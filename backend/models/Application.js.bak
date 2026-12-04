const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'JobPosting', required: true },
  applicantId: { type: String, required: true }, 
  status: { type: String, enum: ['Applied', 'Shortlisted', 'Rejected', 'Hired', 'Removed'], default: 'Applied' },
  resumeFile: { fileName: String, filePath: String, mimetype: String },
  formData: {
    totalExperienceYears: { type: Number, required: true },
    degreeType: { type: String, required: true }, 
    degreeName: { type: String, required: true }, 
    graduationYear: { type: Number },
    expectedSalary: { type: Number },
    currentSalary: { type: Number },
    age: { type: Number }
  },
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);