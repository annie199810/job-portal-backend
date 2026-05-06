const User = require('../models/User');
const Job = require('../models/Job');

exports.saveJob = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const jobId = req.params.jobId;
    const idx = user.savedJobs.indexOf(jobId);
    if (idx > -1) {
      user.savedJobs.splice(idx, 1);
      await user.save();
      return res.json({ message: 'Job removed from saved', saved: false });
    }
    user.savedJobs.push(jobId);
    await user.save();
    res.json({ message: 'Job saved successfully', saved: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSavedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedJobs',
      populate: { path: 'employer', select: 'companyName companyLogo' }
    });
    res.json(user.savedJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -savedJobs');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
