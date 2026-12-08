const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// ============================================================
// PUT /api/jobs/:jobId/apply
// ============================================================
router.put('/:jobId/apply', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userEmail, fullName, phone, experience, degree, expectedSalary } = req.body;

    // Validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!userEmail || !emailRegex.test(userEmail)) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    if (!phone || String(phone).length < 7) {
      return res.status(400).json({ success: false, message: "Invalid phone number." });
    }
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid Job ID." });
    }

    const db = mongoose.connection.db;
    const jobObjectId = new mongoose.Types.ObjectId(jobId);

    const job = await db.collection('jobpostings').findOne({ _id: jobObjectId });
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });
    if (job.status !== 'Open') return res.status(400).json({ success: false, message: "Job not accepting applications." });

    // Duplicate check
    const existing = await db.collection('applications').findOne({ jobId: jobObjectId, userEmail });
    if (existing) return res.status(409).json({ success: false, message: "You have already applied to this job." });

    // Save with account-specific data
    const record = {
      jobId: jobObjectId,
      jobTitle: job.jobTitle,
      employerId: job.employerId,
      userEmail,
      fullName: String(fullName || '').slice(0, 100),
      phone: String(phone).slice(0, 30),
      experience: Number(experience) || 0,
      degree: String(degree || '').slice(0, 100),
      expectedSalary: Number(expectedSalary) || 0,
      resumeUrl: req.body.resumeUrl || "No CV Attached",
      status: "Under Review",
      createdAt: new Date()
    };

    const result = await db.collection('applications').insertOne(record);
    res.status(200).json({ success: true, message: "Application submitted!", data: { _id: result.insertedId, ...record } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// GET /api/jobs/:jobId/applicants → filter by job
// ============================================================
router.get('/:jobId/applicants', async (req, res) => {
  try {
    const { jobId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid Job ID." });
    }
    const db = mongoose.connection.db;
    const apps = await db.collection('applications')
      .find({ jobId: new mongoose.Types.ObjectId(jobId) })
      .toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// GET /api/jobs/user/:email → seeker's own applications
// ============================================================
router.get('/user/:email', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const apps = await db.collection('applications')
      .find({ userEmail: req.params.email })
      .sort({ createdAt: -1 })
      .toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// GET /api/jobs/employer/:email/applicants → all applicants for recruiter
// ============================================================
router.get('/employer/:email/applicants', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const apps = await db.collection('applications')
      .find({ employerId: req.params.email })
      .sort({ createdAt: -1 })
      .toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// GET /api/jobs/search/candidates → global search with filters
// ============================================================
router.get('/search/candidates', async (req, res) => {
  try {
    const { jobId, degree, experience, expectedSalary, keyword } = req.query;
    const db = mongoose.connection.db;
    let query = {};

    if (jobId && mongoose.Types.ObjectId.isValid(jobId)) {
      query.jobId = new mongoose.Types.ObjectId(jobId);
    }
    if (degree && degree !== 'Any') {
      query.degree = { $regex: new RegExp('^' + degree + '$', 'i') };
    }
    if (experience) {
      query.experience = { $gte: Number(experience) };
    }
    if (expectedSalary) {
      query.expectedSalary = { $lte: Number(expectedSalary) };
    }
    if (keyword) {
      query.$or = [
        { userEmail: { $regex: keyword, $options: 'i' } },
        { fullName: { $regex: keyword, $options: 'i' } }
      ];
    }

    const apps = await db.collection('applications').find(query).toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// PUT /api/jobs/:jobId/status
// ============================================================
router.put('/:jobId/status', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status } = req.body;
    if (!mongoose.Types.ObjectId.isValid(jobId)) return res.status(400).json({ message: "Invalid Job ID" });
    const db = mongoose.connection.db;
    await db.collection('jobpostings').updateOne({ _id: new mongoose.Types.ObjectId(jobId) }, { $set: { status } });
    res.status(200).json({ success: true, message: `Status updated to ${status}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// PUT /api/jobs/applications/:id/remove
// ============================================================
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
