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
router.post('/:jobId/apply', upload.single('cv'), applicationController.applyForJob);
router.get('/:jobId/applicants', applicationController.getJobApplicants);

module.exports = router;
router.put('/applications/:id/remove', applicationController.removeApplicant);
