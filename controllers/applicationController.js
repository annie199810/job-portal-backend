const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || job.status !== 'active') return res.status(404).json({ message: 'Job not found or closed' });
    const existing = await Application.findOne({ job: req.params.jobId, applicant: req.user._id });
    if (existing) return res.status(400).json({ message: 'Already applied for this job' });
    const application = await Application.create({
      job: req.params.jobId,
      applicant: req.user._id,
      employer: job.employer,
      coverLetter: req.body.coverLetter || '',
      resume: req.body.resume || req.user.resume || '',
      statusHistory: [{ status: 'pending', note: 'Application submitted' }]
    });
    job.applicationsCount += 1;
    await job.save();
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.user._id })
      .populate('job', 'title companyName location jobType salaryMin salaryMax status')
      .sort('-createdAt');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.employer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const apps = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email avatar phone skills experience education linkedIn github portfolio resume')
      .sort('-createdAt');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status, note, interviewDate, interviewMode, interviewLink, employerNote } = req.body;
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    if (app.employer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    app.status = status;
    app.statusHistory.push({ status, note: note || '' });
    if (interviewDate) app.interviewDate = interviewDate;
    if (interviewMode) app.interviewMode = interviewMode;
    if (interviewLink) app.interviewLink = interviewLink;
    if (employerNote) app.employerNote = employerNote;
    await app.save();
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.withdrawApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    if (app.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    app.status = 'withdrawn';
    app.statusHistory.push({ status: 'withdrawn', note: 'Withdrawn by applicant' });
    await app.save();
    res.json({ message: 'Application withdrawn' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEmployerApplications = async (req, res) => {
  try {
    const apps = await Application.find({ employer: req.user._id })
      .populate('job', 'title location jobType')
      .populate('applicant', 'name email avatar skills experience')
      .sort('-createdAt');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
