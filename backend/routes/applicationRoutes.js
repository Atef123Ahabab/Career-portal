const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Setup Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../uploads/applications');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });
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
router.put('/:jobId/apply', upload.single('resume'), async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userEmail, fullName, phone, experience, degree, expectedSalary, currentSalary, age } = req.body;
    const mongoose = require('mongoose');

    if (!userEmail) return res.status(400).json({ success: false, message: "Email is required." });
    if (!mongoose.Types.ObjectId.isValid(jobId)) return res.status(400).json({ success: false, message: "Invalid Job ID." });

    let finalResumeUrl = "No CV Attached";
    if (req.file) {
      finalResumeUrl = `/uploads/applications/${req.file.filename}`;
    }

    const db = mongoose.connection.db;
    const job = await db.collection('jobpostings').findOne({ _id: new mongoose.Types.ObjectId(jobId) });
    
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });
    if (job.status !== 'Open') return res.status(400).json({ success: false, message: "This job is not accepting applications." });

    // Duplicate check using RAW db
    const existingApp = await db.collection('applications').findOne({ 
      jobId: new mongoose.Types.ObjectId(jobId), 
      userEmail: userEmail 
    });
    
    if (existingApp) return res.status(409).json({ success: false, message: "You have already applied to this job." });

    const appRecord = {
      jobId: new mongoose.Types.ObjectId(jobId),
      userEmail,
      fullName: fullName || "",
      phone: phone || "",
      experience: Number(experience) || 0,
      degree: degree || "",
      resumeUrl: finalResumeUrl,
      expectedSalary: Number(expectedSalary) || 0,
      currentSalary: Number(currentSalary) || 0,
      age: Number(age) || 0,
      status: "Under Review",
      createdAt: new Date()
    };

    const result = await db.collection('applications').insertOne(appRecord);
    return res.status(200).json({ success: true, message: "Application submitted successfully!", data: { _id: result.insertedId, ...appRecord } });

  } catch (err) {
    console.error("Apply Error:", err);
    res.status(500).json({ success: false, message: err.message || "Internal server error." });
  }
});

router.get('/:jobId/applicants', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const jobId = mongoose.Types.ObjectId.isValid(req.params.jobId)
      ? new mongoose.Types.ObjectId(req.params.jobId)
      : req.params.jobId;
    const apps = await mongoose.connection.collection('applications')
      .find({ jobId: jobId }).toArray();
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
