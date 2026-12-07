const { Roadmap, Profile } = require('../models/InterviewTrainer');
const axios = require('axios');

// @desc    Generate a 7-day roadmap using AI
// @route   POST /api/v1/roadmap/generate
// @access  Private
exports.generateRoadmap = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user_id: req.user.id });
    const user = req.user; // From protect middleware

    if (!profile) {
      return res.status(400).json({ success: false, error: 'Please complete your profile first' });
    }

    // Call AI Service
    const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/ai/generate-roadmap`, {
      name: user.name || 'User',
      education: profile.education,
      role_type: profile.experience_years > 0 ? 'Experienced' : 'Fresher',
      job_role: profile.job_role,
      experience_years: profile.experience_years
    });

    const aiRoadmap = aiResponse.data.roadmap;

    // Save to DB
    let roadmap = await Roadmap.findOne({ user_id: req.user.id });

    const roadmapData = {
      user_id: req.user.id,
      title: `${profile.job_role} 7-Day Mastery`,
      days: aiRoadmap.map(d => ({
        day: d.day,
        title: d.title,
        tasks: d.tasks,
        isCompleted: false
      }))
    };

    if (roadmap) {
      roadmap = await Roadmap.findOneAndUpdate(
        { user_id: req.user.id },
        { $set: roadmapData },
        { new: true }
      );
    } else {
      roadmap = await Roadmap.create(roadmapData);
    }

    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'AI Service Error' });
  }
};

// @desc    Get user roadmap
// @route   GET /api/v1/roadmap
// @access  Private
exports.getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({ user_id: req.user.id });

    if (!roadmap) {
      return res.status(404).json({ success: false, error: 'Roadmap not found. Please generate one.' });
    }

    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Update task completion status
// @route   PUT /api/v1/roadmap/task
// @access  Private
exports.updateTaskStatus = async (req, res) => {
  try {
    const { day, taskIndex, isCompleted } = req.body;
    
    const roadmap = await Roadmap.findOne({ user_id: req.user.id });
    if (!roadmap) return res.status(404).json({ success: false, error: 'Roadmap not found' });

    const dayObj = roadmap.days.find(d => d.day === day);
    if (!dayObj) return res.status(400).json({ success: false, error: 'Day not found' });

    // Actually, task completion is per day or per task? 
    // The schema has isCompleted per day. Standardizing to per day for now or we can make it more granular.
    // Let's stick to per day for simplicity in UI.
    dayObj.isCompleted = isCompleted;
    
    await roadmap.save();

    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
