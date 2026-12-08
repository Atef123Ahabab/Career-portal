const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/career_portal';
    await mongoose.connect(mongoURI);
    console.log(`✅ MongoDB: ${mongoose.connection.name}`);
  } catch (err) {
    console.error('❌ MongoDB failed:', err.message);
    process.exit(1);
  }
};
module.exports = connectDB;
