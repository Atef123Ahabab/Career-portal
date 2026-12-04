const fs = require('fs');
const path = 'controllers/applicationController.js';

const content = `const Application = require('../models/Application');
const JobPosting = require('../models/JobPosting');

exports.applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await JobPosting.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    const newApplication = new Application({
      jobId: jobId,
      applicantId: req.body.applicantEmail || req.body.email || 'unknown@example.com',
      status: 'Applied',
      resumeFile: req.file ? { fileName: req.file.originalname, filePath: req.file.path, mimetype: req.file.mimetype } : undefined,
      formData: {
        totalExperienceYears: Number(req.body.experienceYears) || 0,
        degreeType: req.body.degree || 'Unknown',
        degreeName: req.body.major || 'Unknown',
        graduationYear: Number(req.body.graduationYear) || null,
        expectedSalary: Number(req.body.expectedSalary) || 0,
        currentSalary: Number(req.body.currentSalary) || 0,
        age: Number(req.body.age) || null
      }
    });

    await newApplication.save();
    res.status(201).json({ success: true, message: 'Application submitted successfully', data: newApplication });
  } catch (error) {
    console.error('APPLICATION SUBMIT ERROR:', error);
    res.status(500).json({ success: false, message: 'Error submitting application', error: error.message });
  }
};

exports.getJobApplicants = async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.jobId });
    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
`;

fs.writeFileSync(path, content, 'utf8');
console.log('✅ applicationController.js written successfully.');
