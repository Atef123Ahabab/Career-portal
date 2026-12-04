const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const applicationController = require('../controllers/applicationController');

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '..', 'uploads', 'applications');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// Add back size limit (5MB), remove fileFilter to avoid blocking
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// Field name must match the frontend FormData: 'cv'

// ===== UNIVERSAL USER APPLICATIONS ROUTE (must precede /:jobId) =====
router.get('/user/:email', async (req, res) => {
  try {
    const rawEmail = decodeURIComponent(req.params.email);
    const lowerEmail = rawEmail.toLowerCase();
    const mongoose = require('mongoose');
    const conn = mongoose.connection;

    const apps = await conn.collection('applications').find({
      $or: [
        { userEmail: lowerEmail }, { userEmail: rawEmail },
        { email: lowerEmail }, { email: rawEmail }
      ]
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

router.post('/:jobId/apply', upload.single('cv'), applicationController.applyForJob);

    }

    const JobPosting = require('../models/JobPosting');
    const job = await JobPosting.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    if (job.status === 'On Hold' || job.status === 'Closed') {
      return res.status(400).json({ success: false, message: 'This job is not accepting applications right now.' });
    }

    const mongoose = require('mongoose');
    const conn = mongoose.connection;
    const appRecord = {
      jobId,
      userEmail: finalEmail,
      phone: finalPhone,
      experience: experience || 0,
      degree: degree || 'N/A',
      resumeUrl: resumeUrl || '',
      status: 'Under Review',
      createdAt: new Date(),
    };

    let JobApplication;
    try { JobApplication = require('../models/JobApplication'); } catch (e) {}
    if (JobApplication && JobApplication.create) {
      const doc = await JobApplication.create(appRecord);
      return res.json({ success: true, data: doc });
    } else {
      const result = await conn.collection('applications').insertOne(appRecord);
      return res.json({ success: true, data: { _id: result.insertedId, ...appRecord } });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


// Toggle Job Status (Open / On Hold / Closed)
router.put('/:jobId/status', async (req, res) => {
  try {
    const JobPosting = require('../models/JobPosting');
    const { status } = req.body;
    if (!['Open', 'On Hold', 'Closed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }
    const job = await JobPosting.findByIdAndUpdate(req.params.jobId, { status }, { new: true });
    if (!job) return res.status(404).json({ success: false, message: 'Job not found.' });
    res.json({ success: true, data: job });
  } catch (err) {
    console.error('Status update error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});


// Get applicants for a specific job (enriched with email and cvUrl)
router.get('/:jobId/applicants', async (req, res) => {
  try {
    const JobApplication = require('../models/JobApplication');
    const JobPosting = require('../models/JobPosting');
    
    let apps = [];
    try {
      apps = await JobApplication.find({ jobId: req.params.jobId }).lean();
    } catch (e) {
      // Fallback to raw collection if model fails
      const mongoose = require('mongoose');
      apps = await mongoose.connection.collection('applications').find({ jobId: req.params.jobId }).toArray();
    }

    // Normalize the data so the frontend always gets what it expects
    const normalized = apps.map(app => ({
      _id: app._id,
      jobId: app.jobId,
      userEmail: app.userEmail || app.email || 'Unknown',
      phone: app.phone || 'N/A',
      experience: app.experience || 'N/A',
      degree: app.degree || 'N/A',
      expectedSalary: app.expectedSalary || 'N/A',
      // Ensure resumeUrl has a valid path
      resumeUrl: app.resumeUrl || app.cvUrl || app.resume || null,
      status: app.status || 'Under Review',
      createdAt: app.createdAt
    }));

    res.json({ success: true, data: normalized });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
router.put('/applications/:id/remove', applicationController.removeApplicant);
