const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// ============================================================
// PUT /api/jobs/:jobId/apply  → Apply to a job
// ============================================================
router.put('/:jobId/apply', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userEmail, fullName, phone, experience, degree, expectedSalary } = req.body;

    // ---- SAFETY VALIDATION ----
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!userEmail || !emailRegex.test(userEmail)) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    const phoneRegex = /^[+]?[0-9]{7,15}$/;
    if (!phone || !phoneRegex.test(String(phone).replace(/[\s-]/g, ''))) {
      return res.status(400).json({ success: false, message: "Invalid phone number." });
    }

    // ---- VALIDATE jobId ----
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid Job ID." });
    }
    const jobObjectId = new mongoose.Types.ObjectId(jobId);

    const db = mongoose.connection.db;

    // ---- CHECK JOB EXISTS AND IS OPEN ----
    const job = await db.collection('jobpostings').findOne({ _id: jobObjectId });
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found." });
    }
    if (job.status !== 'Open') {
      return res.status(400).json({ success: false, message: "This job is not accepting applications." });
    }

    // ---- DUPLICATE PREVENTION ----
    const existing = await db.collection('applications').findOne({ 
      jobId: jobObjectId, 
      userEmail 
    });
    if (existing) {
      return res.status(409).json({ success: false, message: "You have already applied to this job." });
    }

    // ---- RESUME URL ----
    let resumeUrl = "No CV Attached";
    if (req.file) {
      resumeUrl = `/uploads/applications/${req.file.filename}`;
    } else if (req.body.resumeUrl) {
      const sanitized = String(req.body.resumeUrl).replace(/<script|javascript:/gi, '');
      resumeUrl = sanitized.slice(0, 500);
    }

    // ---- INSERT ----
    const record = {
      jobId: jobObjectId,
      userEmail,
      fullName: String(fullName || '').slice(0, 100),
      phone: String(phone).slice(0, 30),
      experience: Number(experience) || 0,
      degree: String(degree || '').slice(0, 100),
      resumeUrl,
      expectedSalary: Number(expectedSalary) || 0,
      status: 'Under Review',
      createdAt: new Date()
    };

    const result = await db.collection('applications').insertOne(record);
    return res.status(200).json({ 
      success: true, 
      message: "Application submitted successfully!", 
      data: { _id: result.insertedId, ...record } 
    });

  } catch (err) {
    console.error("Apply Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// GET /api/jobs/:jobId/applicants  → Get all applicants
// ============================================================
router.get('/:jobId/applicants', async (req, res) => {
  try {
    const { jobId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid Job ID." });
    }
    const jobObjectId = new mongoose.Types.ObjectId(jobId);
    const db = mongoose.connection.db;

    const apps = await db.collection('applications').find({ jobId: jobObjectId }).toArray();
    const normalized = apps.map(a => ({
      _id: a._id,
      jobId: a.jobId,
      userEmail: a.userEmail || a.email || 'Unknown',
      fullName: a.fullName || '',
      phone: a.phone || 'N/A',
      experience: a.experience || 0,
      degree: a.degree || 'N/A',
      resumeUrl: a.resumeUrl || a.cvUrl || null,
      status: a.status || 'Under Review'
    }));

    res.status(200).json({ success: true, count: normalized.length, data: normalized });
  } catch (err) {
    console.error("Fetch Applicants Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// PUT /api/jobs/:jobId/status  → Hold/Resume job
// ============================================================
router.put('/:jobId/status', async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status } = req.body;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid Job ID." });
    }
    const db = mongoose.connection.db;
    const result = await db.collection('jobpostings').updateOne(
      { _id: new mongoose.Types.ObjectId(jobId) },
      { $set: { status } }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ success: false, message: "Job not found." });
    }
    res.status(200).json({ success: true, message: `Status updated to ${status}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// PUT /api/jobs/applications/:id/remove  → Remove applicant
// ============================================================
router.put('/applications/:id/remove', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid Application ID." });
    }
    const db = mongoose.connection.db;
    const result = await db.collection('applications').updateOne(
      { _id: new mongoose.Types.ObjectId(id) },
      { $set: { status: 'Removed' } }
    );
    res.status(200).json({ success: true, message: "Applicant removed." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// GET /api/jobs/user/:email  → Get applications by user
// ============================================================
router.get('/user/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const db = mongoose.connection.db;
    const apps = await db.collection('applications').find({ userEmail: email }).toArray();
    res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


// ============================================================
// GET /api/jobs/search/candidates → Global Candidate Search
// ============================================================
// ============================================================
// GET /api/jobs/search/candidates → Search candidates by job + filters
// ============================================================
router.get('/search/candidates', async (req, res) => {
  try {
    const { jobId, degree, experience, expectedSalary, keyword } = req.query;
    const mongoose = require('mongoose');
    const db = mongoose.connection.db;

    // Build query dynamically
    let query = {};

    // 1. Filter by job (only if jobId provided and valid)
    if (jobId && jobId !== '' && mongoose.Types.ObjectId.isValid(jobId)) {
      query.jobId = new mongoose.Types.ObjectId(jobId);
    }

    // 2. Degree exact match
    if (degree && degree !== 'Any') {
      query.degree = { $regex: new RegExp('^' + degree + '$', 'i') };
    }

    // 3. Experience exact value (min matched by exact number)
    if (experience) {
      query.experience = { $gte: Number(experience) };
    }

    // 4. Expected salary exact value — should equal
    if (expectedSalary) {
      query.expectedSalary = Number(expectedSalary);
    }

    // 5. Keyword (name or email)
    if (keyword) {
      query.$or = [
        { userEmail: { $regex: keyword, $options: 'i' } },
        { fullName: { $regex: keyword, $options: 'i' } }
      ];
    }

    // Fetch from BOTH collections to be safe
    const apps1 = await db.collection('applications').find(query).toArray();
    const apps2 = await db.collection('jobapplications').find(query).toArray();

    // Deduplicate by _id
    const combined = [...apps1, ...apps2];
    const unique = Array.from(new Map(combined.map(item => [item._id.toString(), item])).values());

    res.status(200).json({ success: true, count: unique.length, data: unique });
  } catch (err) {
    console.error("Search Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

