const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// 1. GET User Applications (For Job Seeker "My Applications")
router.get('/user/:email', async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase();
    const apps = await mongoose.connection.collection('applications').find({
      $or: [{ userEmail: email }, { email: email }]
    }).toArray();
    
    const JobPosting = require('../models/JobPosting');
    const enriched = await Promise.all(apps.map(async (a) => {
      try {
        const job = await JobPosting.findById(a.jobId);
        return { ...a, jobTitle: job?.jobTitle || 'Job' };
      } catch (e) { return { ...a, jobTitle: 'Job' }; }
    }));
    
    res.json({ success: true, count: enriched.length, data: enriched });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. PUT Apply for Job
router.put('/:jobId/apply', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userEmail, email, phone, experience, degree, resumeUrl } = req.body;
    const finalEmail = (userEmail || email || '').toLowerCase();
    
    if (!finalEmail || !phone) {
      return res.status(400).json({ success: false, message: 'Email and phone required' });
    }
    
    const JobPosting = require('../models/JobPosting');
    const job = await JobPosting.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    
    if (job.status === 'On Hold' || job.status === 'Closed') {
      return res.status(400).json({ success: false, message: 'This job is not accepting applications right now.' });
    }
    
    const appRecord = {
      jobId, userEmail: finalEmail, phone,
      experience: experience || 0, degree: degree || 'N/A',
      resumeUrl: resumeUrl || '', status: 'Under Review', createdAt: new Date()
    };
    
    const result = await mongoose.connection.collection('applications').insertOne(appRecord);
    res.json({ success: true, data: { _id: result.insertedId, ...appRecord } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3. GET Applicants for a specific job
router.get('/:jobId/applicants', async (req, res) => {
  try {
    const apps = await mongoose.connection.collection('applications')
      .find({ jobId: req.params.jobId }).toArray();
      
    const normalized = apps.map(a => ({
      _id: a._id,
      jobId: a.jobId,
      userEmail: a.userEmail || a.email || 'Unknown',
      phone: a.phone || 'N/A',
      experience: a.experience || 'N/A',
      degree: a.degree || 'N/A',
      resumeUrl: a.resumeUrl || a.cvUrl || null,
      status: a.status || 'Under Review'
    }));
    
    res.json({ success: true, data: normalized });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 4. PUT Toggle Job Status (Hold/Resume)
router.put('/:jobId/status', async (req, res) => {
  try {
    const JobPosting = require('../models/JobPosting');
    const { status } = req.body;
    if (!['Open', 'On Hold', 'Closed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }
    const job = await JobPosting.findByIdAndUpdate(req.params.jobId, { status }, { new: true });
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });
    res.json({ success: true, data: job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 5. PUT Remove Applicant
router.put('/applications/:applicationId/remove', async (req, res) => {
  try {
    await mongoose.connection.collection('applications').deleteOne({
      _id: new mongoose.Types.ObjectId(req.params.applicationId)
    });
    res.json({ success: true, message: 'Applicant removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
