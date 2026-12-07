const mongoose = require('mongoose');

const SimulationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  gravityValue: { type: Number, required: true },
  config: { type: Object }, // Store object positions/scales
  aiPrediction: { type: String },
  duration: { type: Number }, // in seconds
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Simulation', SimulationSchema);
