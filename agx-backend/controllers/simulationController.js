const Simulation = require('../models/Simulation');
const User = require('../models/User');
const axios = require('axios');

const startSimulation = async (req, res) => {
  const user = await User.findById(req.user.id);

  // Check Demo Limits
  if (!user.isPremium && user.simulationsCount >= 4) {
    return res.status(403).json({
      success: false,
      message: 'Demo limit reached. Please upgrade to premium.',
    });
  }

  try {
    const { gravityValue, config } = req.body;

    // Call AI Service for prediction (Placeholder integration)
    let aiPrediction = "Predicting stable orbit...";
    try {
      const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/predict`, {
        gravity: gravityValue,
        objects: config
      });
      aiPrediction = aiResponse.data.insight;
    } catch (e) {
      console.log("AI Service unavailable, using default prediction.");
    }

    const sim = await Simulation.create({
      user: req.user.id,
      gravityValue,
      config,
      aiPrediction
    });

    // Increment count if not premium
    if (!user.isPremium) {
      user.simulationsCount += 1;
      await user.save();
    }

    res.status(201).json({ success: true, data: sim });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await Simulation.find({ user: req.user.id }).sort('-createdAt');
    res.status(200).json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = { startSimulation, getHistory };
