const express = require('express');
const { updateProfile, getProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getProfile)
  .post(protect, updateProfile);

module.exports = router;
