const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers, toggleUserStatus, getAllJobs, toggleFeaturedJob, getContacts, updateContactStatus } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));
router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.put('/users/:id/toggle', toggleUserStatus);
router.get('/jobs', getAllJobs);
router.put('/jobs/:id/feature', toggleFeaturedJob);
router.get('/contacts', getContacts);
router.put('/contacts/:id', updateContactStatus);

module.exports = router;
