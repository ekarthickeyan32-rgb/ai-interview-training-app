const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agx_system', {
      serverSelectionTimeoutMS: 2000 // Fast fail for demo
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('⚠️ MongoDB NOT found. Running in Mock Mode for UI demonstration.');
    // We don't exit(1) to allow the app to be previewed
  }
};

module.exports = connectDB;
