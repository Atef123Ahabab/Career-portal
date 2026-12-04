const Application = require('../models/Application');
const JobPosting = require('../models/JobPosting');

exports.applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await JobPosting.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    // Log exactly what the frontend sent
    console.log('📥 Incoming Application Data:', req.body);
    console.log('📎 Uploaded File:', req.file ? req.file.originalname : 'No file');

    // Create the application, matching the strict Application.js schema exactly
    const newApplication = new Application({
      jobId: jobId,
      applicantId: req.body.applicantEmail || req.body.email || 'unknown@example.com',
      status: 'Applied', 
      resumeFile: req.file ? { 
        fileName: req.file.originalname, 
        filePath: req.file.path, 
        mimetype: req.file.mimetype 
      } : undefined,
      formData: {
        totalExperienceYears: Number(req.body.experienceYears || req.body.totalExperienceYears) || 0,
        degreeType: req.body.degree || req.body.degreeType || 'Unknown', 
        degreeName: req.body.major || req.body.degreeName || 'Unknown', 
        graduationYear: Number(req.body.graduationYear) || null,
        expectedSalary: Number(req.body.expectedSalary) || 0,
        currentSalary: Number(req.body.currentSalary) || 0,
        age: Number(req.body.age) || null
      }
    });

    await newApplication.save();
    res.status(201).json({ success: true, message: 'Application submitted successfully', data: newApplication });
  } catch (error) {
    console.error('❌ APPLICATION SUBMIT ERROR:', error);
    res.status(500).json({ success: false, message: 'Error submitting application', error: error.message });
  }
};

exports.getJobApplicants = async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.jobId, status: { $ne: 'Removed' } });
    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove an applicant (soft delete)
// @route   PUT /api/jobs/applications/:id/remove
exports.removeApplicant = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    application.status = 'Removed';
    await application.save();
    res.status(200).json({ success: true, message: 'Applicant removed', data: application });
  } catch (error) {
    console.error('removeApplicant error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
