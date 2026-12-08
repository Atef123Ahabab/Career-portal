const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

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

router.put('/:jobId/apply', upload.single('resume'), async (req, res) => {
  try {
    const { jobId } = req.params;
    const userEmail = req.body.userEmail || '';
    const phone = req.body.phone || '';
    
    // Super permissive: Just needs @ and .
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail);
    if (!userEmail || !isEmailValid) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    if (!phone) {
      return res.status(400).json({ success: false, message: "Invalid phone number." });
    }
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid Job ID." });
    }

    const db = mongoose.connection.db;
    const jobObjectId = new mongoose.Types.ObjectId(jobId);
    const job = await db.collection('jobpostings').findOne({ _id: jobObjectId });
    
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });
    if (job.status !== 'Open') return res.status(400).json({ success: false, message: "Job closed." });

    const existing = await db.collection('applications').findOne({ jobId: jobObjectId, userEmail });
    if (existing) return res.status(409).json({ success: false, message: "Already applied." });

    let finalResumeUrl = "No CV Attached";
    if (req.file) {
      finalResumeUrl = `/uploads/applications/${req.file.filename}`;
    }

    const record = {
      jobId: jobObjectId,
      jobTitle: job.jobTitle,
      employerId: job.employerId,
      userEmail,
      fullName: String(req.body.fullName || '').slice(0, 100),
      phone: String(phone).slice(0, 30),
      experience: Number(req.body.experience) || 0,
      degree: String(req.body.degree || '').slice(0, 100),
      expectedSalary: Number(req.body.expectedSalary) || 0,
      resumeUrl: finalResumeUrl,
      status: "Under Review",
      createdAt: new Date()
    };

    const result = await db.collection('applications').insertOne(record);
    res.status(200).json({ success: true, message: "Application submitted successfully!", data: { _id: result.insertedId, ...record } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:jobId/applicants', async (req, res) => {
  try {
    const { jobId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(jobId)) return res.status(400).json({ message: "Invalid ID" });
    const db = mongoose.connection.db;
    const apps = await db.collection('applications').find({ jobId: new mongoose.Types.ObjectId(jobId) }).toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/user/:email', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const apps = await db.collection('applications').find({ userEmail: req.params.email }).sort({ createdAt: -1 }).toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/search/candidates', async (req, res) => {
  try {
    const { jobId, degree, experience, expectedSalary, keyword } = req.query;
    const db = mongoose.connection.db;
    let query = {};
    if (jobId && mongoose.Types.ObjectId.isValid(jobId)) query.jobId = new mongoose.Types.ObjectId(jobId);
    if (degree && degree !== 'Any') query.degree = { $regex: new RegExp('^' + degree + '$', 'i') };
    if (experience) query.experience = { $gte: Number(experience) };
    if (expectedSalary) query.expectedSalary = { $lte: Number(expectedSalary) };
    if (keyword) query.$or = [{ userEmail: { $regex: keyword, $options: 'i' } }, { fullName: { $regex: keyword, $options: 'i' } }];
    const apps = await db.collection('applications').find(query).toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:jobId/status', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status } = req.body;
    if (!mongoose.Types.ObjectId.isValid(jobId)) return res.status(400).json({ message: "Invalid ID" });
    const db = mongoose.connection.db;
    await db.collection('jobpostings').updateOne({ _id: new mongoose.Types.ObjectId(jobId) }, { $set: { status } });
    res.status(200).json({ success: true, message: `Status updated to ${status}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/applications/:id/remove', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: "Invalid ID" });
    const db = mongoose.connection.db;
    await db.collection('applications').updateOne({ _id: new mongoose.Types.ObjectId(id) }, { $set: { status: 'Removed' } });
    res.status(200).json({ success: true, message: "Applicant removed" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
