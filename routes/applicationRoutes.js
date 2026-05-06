const express = require('express');
const router = express.Router();
const { applyJob, getMyApplications, getJobApplications, updateApplicationStatus, withdrawApplication, getEmployerApplications } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/apply/:jobId', protect, authorize('jobseeker'), applyJob);
router.get('/my-applications', protect, authorize('jobseeker'), getMyApplications);
router.get('/employer', protect, authorize('employer', 'admin'), getEmployerApplications);
router.get('/job/:jobId', protect, authorize('employer', 'admin'), getJobApplications);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);
router.put('/:id/withdraw', protect, authorize('jobseeker'), withdrawApplication);

module.exports = router;
