const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Contact = require('../models/Contact');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalJobs, totalApplications, totalContacts,
      jobSeekers, employers, activeJobs, pendingApps] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
      Contact.countDocuments(),
      User.countDocuments({ role: 'jobseeker' }),
      User.countDocuments({ role: 'employer' }),
      Job.countDocuments({ status: 'active' }),
      Application.countDocuments({ status: 'pending' }),
    ]);
    const recentJobs = await Job.find().sort('-createdAt').limit(5).populate('employer', 'name companyName');
    const recentUsers = await User.find().sort('-createdAt').limit(5).select('-password');
    res.json({ totalUsers, totalJobs, totalApplications, totalContacts, jobSeekers, employers, activeJobs, pendingApps, recentJobs, recentUsers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { role, page = 1, limit = 20 } = req.query;
    const query = role ? { role } : {};
    const total = await User.countDocuments(query);
    const users = await User.find(query).select('-password').sort('-createdAt')
      .skip((page - 1) * limit).limit(Number(limit));
    res.json({ users, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ message: `User ${user.isActive ? 'activated' : 'deactivated'}`, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllJobs = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    const total = await Job.countDocuments(query);
    const jobs = await Job.find(query).populate('employer', 'name companyName')
      .sort('-createdAt').skip((page - 1) * limit).limit(Number(limit));
    res.json({ jobs, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleFeaturedJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    job.isFeatured = !job.isFeatured;
    await job.save();
    res.json({ message: `Job ${job.isFeatured ? 'featured' : 'unfeatured'}`, isFeatured: job.isFeatured });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort('-createdAt');
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateContactStatus = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
