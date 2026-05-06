const express = require('express');
const router = express.Router();
const { saveJob, getSavedJobs, getPublicProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/save-job/:jobId', protect, saveJob);
router.get('/saved-jobs', protect, getSavedJobs);
router.get('/profile/:id', getPublicProfile);

module.exports = router;
