const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const connectDB = require('./config/database');
const resumeRoutes = require('./routes/resumeRoutes');
const jobPostingRoutes = require('./routes/jobPostingRoutes');
const profileRoutes = require('./routes/profileRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');
const adminRoutes = require('./routes/adminRoutes');
const auditLogRoutes = require('./routes/auditLogRoutes');
const subscriptionsRoutes = require('./routes/subscriptionsRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const skillRoutes = require('./routes/skill');

const app = express();
try { require("./middleware/security")(app); } catch(e) {}

const PORT = process.env.PORT || 1008;
const HOST = process.env.HOST || '0.0.0.0';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: '*', credentials: true }));

const uploadsRoot = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsRoot)) fs.mkdirSync(uploadsRoot, { recursive: true });

app.use('/uploads', (req, res, next) => {
  res.setHeader('Content-Disposition', 'attachment');
  res.setHeader('Cache-Control', 'no-store');
  next();
}, express.static(uploadsRoot));

app.use('/api/profile', profileRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/audit-logs', auditLogRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/jobs', jobPostingRoutes);
app.use('/api/jobs', applicationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/subscriptions', subscriptionsRoutes);

app.get('/api/health', (req, res) => res.json({ success: true }));

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found', path: req.originalUrl });
});

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, HOST, () => console.log(`Server on http://localhost:${PORT}`));
  } catch (e) {
    console.error('Failed:', e);
    process.exit(1);
  }
};

start();
module.exports = app;
