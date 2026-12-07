const { Profile } = require('../models/InterviewTrainer');

// @desc    Update or create user profile
// @route   POST /api/v1/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ user_id: req.user.id });

    const profileData = {
      user_id: req.user.id,
      education: req.body.education,
      experience_years: req.body.experience_years,
      sector: req.body.sector,
      job_role: req.body.job_role,
      target_countries: req.body.target_countries,
      target_company_type: req.body.target_company_type,
    };

    if (profile) {
      profile = await Profile.findOneAndUpdate(
        { user_id: req.user.id },
        { $set: profileData },
        { new: true }
      );
    } else {
      profile = await Profile.create(profileData);
    }

    res.status(200).json({
      success: true,
      data: profile
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get user profile
// @route   GET /api/v1/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user_id: req.user.id });

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    res.status(200).json({
      success: true,
      data: profile
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
