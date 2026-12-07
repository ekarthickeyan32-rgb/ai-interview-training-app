const express = require('express');
const { generateRoadmap, getRoadmap, updateTaskStatus } = require('../controllers/roadmapController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getRoadmap);
router.post('/generate', protect, generateRoadmap);
router.put('/task', protect, updateTaskStatus);

module.exports = router;
