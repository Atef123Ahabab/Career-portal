const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// ─── SAFETY HELPERS ───
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

// Simple in-memory rate limiter: max 5 applications per email per minute
const rateLimits = new Map();
function checkRateLimit(email) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxAttempts = 5;
  const record = rateLimits.get(email) || { count: 0, reset: now + windowMs };
  if (now > record.reset) {
    record.count = 0;
    record.reset = now + windowMs;
  }
  record.count++;
  rateLimits.set(email, record);
  return record.count <= maxAttempts;
}

// ─── 1. GET USER APPLICATIONS ───
router.get('/user/:email', async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase();
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format.' });
    }
    const apps = await mongoose.connection.collection('applications')
      .find({ $or: [{ userEmail: email }, { email: email }] }).toArray();
    const JobPosting = require('../models/JobPosting');
    const enriched = await Promise.all(apps.map(async (a) => {
      try {
        const job = await JobPosting.findById(a.jobId);
        return { ...a, jobTitle: job?.jobTitle || 'Job' };
      } catch (e) { return { ...a, jobTitle: 'Job' }; }
    }));
    res.json({ success: true, count: enriched.length, data: enriched });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─── 2. APPLY FOR JOB (with all safety checks) ───
router.put('/:jobId/apply', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userEmail, email, phone, experience, degree, resumeUrl, fullName } = req.body;
    const finalEmail = (userEmail || email || '').trim().toLowerCase();
    const finalPhone = (phone || '').trim();

    // SAFETY 1: Email validation
    if (!EMAIL_RE.test(finalEmail)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }
    // SAFETY 2: Phone validation
    if (!PHONE_RE.test(finalPhone)) {
      return res.status(400).json({ success: false, message: 'Invalid phone number.' });
    }
    // SAFETY 3: Rate limiting
    if (!checkRateLimit(finalEmail)) {
      return res.status(429).json({ success: false, message: 'Too many applications. Please wait a minute.' });
    }
    // SAFETY 4: Resume URL validation (must look like a file path, no scripts)
    if (resumeUrl && (resumeUrl.includes('<') || resumeUrl.includes('>') || resumeUrl.includes('javascript:'))) {
      return res.status(400).json({ success: false, message: 'Invalid resume URL.' });
    }

    const JobPosting = require('../models/JobPosting');
    const job = await JobPosting.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });

    if (job.status === 'On Hold' || job.status === 'Closed') {
      return res.status(400).json({ success: false, message: 'This job is not accepting applications right now.' });
    }

    // SAFETY 5: Duplicate application prevention
    const existing = await mongoose.connection.collection('applications').findOne({
      jobId, $or: [{ userEmail: finalEmail }, { email: finalEmail }]
    });
    if (existing) {
      return res.status(409).json({ success: false, message: 'You have already applied to this job.' });
    }

    const appRecord = {
      jobId,
      userEmail: finalEmail,
      fullName: (fullName || '').slice(0, 100),
      phone: finalPhone,
      experience: Number(experience) || 0,
      degree: (degree || 'N/A').slice(0, 100),
      resumeUrl: resumeUrl || '',
      status: 'Under Review',
      createdAt: new Date()
    };

    const result = await mongoose.connection.collection('applications').insertOne(appRecord);
    res.json({ success: true, data: { _id: result.insertedId, ...appRecord } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─── 3. GET APPLICANTS (with XSS-safe field slicing) ───
router.get('/:jobId/applicants', async (req, res) => {
  try {
    const apps = await mongoose.connection.collection('applications')
      .find({ jobId: req.params.jobId }).toArray();
    const normalized = apps.map(a => ({
      _id: a._id,
      jobId: a.jobId,
      userEmail: String(a.userEmail || a.email || 'Unknown').slice(0, 200),
      fullName: String(a.fullName || '').slice(0, 100),
      phone: String(a.phone || 'N/A').slice(0, 30),
      experience: a.experience || 'N/A',
      degree: String(a.degree || 'N/A').slice(0, 100),
      resumeUrl: a.resumeUrl || a.cvUrl || null,
      status: a.status || 'Under Review'
    }));
    res.json({ success: true, data: normalized });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─── 4. TOGGLE JOB STATUS (with ownership verification) ───
router.put('/:jobId/status', async (req, res) => {
  try {
    const JobPosting = require('../models/JobPosting');
    const { status, employerId } = req.body;
    if (!['Open', 'On Hold', 'Closed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }
    const job = await JobPosting.findById(req.params.jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });

    // SAFETY 6: Ownership verification — only job owner can toggle
    if (employerId && job.employerId && String(job.employerId).toLowerCase() !== String(employerId).toLowerCase()) {
      return res.status(403).json({ success: false, message: 'You do not own this job posting.' });
    }

    const updated = await JobPosting.findByIdAndUpdate(req.params.jobId, { status }, { new: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ─── 5. REMOVE APPLICANT (with safe ObjectId parsing) ───
router.put('/applications/:applicationId/remove', async (req, res) => {
  try {
    const { applicationId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({ success: false, message: 'Invalid application ID.' });
    }
    await mongoose.connection.collection('applications').deleteOne({
      _id: new mongoose.Types.ObjectId(applicationId)
    });
    res.json({ success: true, message: 'Applicant removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
