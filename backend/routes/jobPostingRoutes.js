const express = require('express');
const multer = require('multer');
const path = require('path');
const jobPostingController = require('../controllers/jobPostingController');
const auth = require('../middleware/auth');

const router = express.Router();

// --- MULTER SETUP FOR JOB DESCRIPTION (JD) UPLOADS ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, 'uploads/jds/'); },
  filename: function (req, file, cb) { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage: storage });

// FEATURE 02: Job Posting & Management Routes

/**
 * API 2.1: Create Job Posting (Now accepts JD file upload)
 * POST /api/jobs/create
 */
router.post('/create', upload.single('jdFile'), jobPostingController.createJobPosting);

/**
 * API 2.3: Get All Job Postings
 * GET /api/jobs?status=Open&location=&jobType=
 */
router.get('/', jobPostingController.getAllJobPostings);

/**
 * API 2.4: Get Jobs by Employer
 * GET /api/jobs/employer/:employerId
 */

// Get all applications for a specific user
router.get('/user/:email', async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase();
    const mongoose = require('mongoose');
    const conn = mongoose.connection;
    
    // Query the applications collection directly (works whether or not model exists)
    const apps = await conn.collection('applications')
      .find({ $or: [{ userEmail: email }, { email: email }, { userEmail: req.params.email }, { email: req.params.email }] })
      .toArray();
    
    // Enrich with job titles
    const JobPosting = require('../models/JobPosting');
    const enriched = await Promise.all(apps.map(async (a) => {
      try {
        const job = await JobPosting.findById(a.jobId);
        return { ...a, jobTitle: job?.jobTitle || 'Job' };
      } catch (e) {
        return { ...a, jobTitle: 'Job' };
      }
    }));
    
    res.json({ success: true, count: enriched.length, data: enriched });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.get('/employer/:employerId', jobPostingController.getEmployerJobs);

/**
 * FEATURE: Featured Jobs
 * GET /api/jobs/featured
 */
router.get('/featured', jobPostingController.getFeaturedJobs);

/**
 * API 2.8: Search Jobs by Skills
 * POST /api/jobs/search/skills
 * Body: { skills[] }
 */
router.post('/search/skills', jobPostingController.searchJobsBySkills);

/**
 * API 2.2: Get Job Posting by ID
 * GET /api/jobs/:jobId
 */
router.get('/:jobId', jobPostingController.getJobPosting);

/**
 * API 2.5: Update Job Posting
 * PUT /api/jobs/:jobId
 */
router.put('/:jobId', jobPostingController.updateJobPosting);

/**
 * FEATURE: Featured Jobs (Premium only)
 * PUT /api/jobs/:jobId/feature
 */
router.put('/:jobId/feature', auth, jobPostingController.featureJob);

/**
 * FEATURE: Featured Jobs (Premium only)
 * PUT /api/jobs/:jobId/unfeature
 */
router.put('/:jobId/unfeature', auth, jobPostingController.unfeatureJob);

/**
 * API 2.6: Close Job Posting
 * PUT /api/jobs/:jobId/close
 */
router.put('/:jobId/close', jobPostingController.closeJobPosting);

/**
 * API 2.7: Delete Job Posting
 * DELETE /api/jobs/:jobId
 */
router.delete('/:jobId', jobPostingController.deleteJobPosting);

/**
 * API 2.9: Apply to Job (Old Route)
 * PUT /api/jobs/:jobId/apply
 */
// router.put('/:jobId/apply', auth, jobApplicationController.applyForJob); // Disabled: Using POST /applicationRoutes instead

/**
 * API 3.2: Get Applications for a Job
 * GET /api/jobs/:jobId/applications
 */
// router.get('/:jobId/applications', jobApplicationController.getJobApplications); // Disabled: Using new route

/**
 * API 3.4: Update Application Status
 * PUT /api/jobs/applications/:applicationId/status
 */
// router.put('/applications/:applicationId/status', jobApplicationController.updateApplicationStatus); // Disabled to fix crash

// --- INTEGRATE NEW ATS ROUTES (Drag & Drop CV System) ---
// This mounts the POST /:jobId/apply and GET /:jobId/applicants routes we built earlier
router.use('/', require('./applicationRoutes'));


// Get jobs posted by a specific employer (by email)
router.get("/user/:email", jobPostingController.getEmployerJobs);


// Toggle Job Status (Open / On Hold / Closed)
router.put('/:jobId/status', async (req, res) => {
  try {
    const { status } = req.body;
    const job = await JobPosting.findByIdAndUpdate(req.params.jobId, { status }, { new: true });
    res.json({ success: true, data: job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;