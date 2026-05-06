const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  requirements: [{ type: String }],
  responsibilities: [{ type: String }],
  employer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  companyLogo: { type: String, default: '' },
  location: { type: String, required: true },
  jobType: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Hybrid'], default: 'Full-time' },
  category: {
    type: String,
    enum: ['Technology', 'Marketing', 'Finance', 'Healthcare', 'Education', 'Design', 'Sales', 'HR', 'Operations', 'Other'],
    default: 'Technology'
  },
  skills: [{ type: String }],
  experienceLevel: { type: String, enum: ['Fresher', 'Junior', 'Mid-level', 'Senior', 'Lead', 'Manager'], default: 'Fresher' },
  salaryMin: { type: Number, default: 0 },
  salaryMax: { type: Number, default: 0 },
  salaryCurrency: { type: String, default: 'INR' },
  salaryPeriod: { type: String, enum: ['Monthly', 'Yearly', 'Hourly'], default: 'Yearly' },
  applicationDeadline: { type: Date },
  openings: { type: Number, default: 1 },
  applicationsCount: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'closed', 'draft'], default: 'active' },
  isFeatured: { type: Boolean, default: false },
  benefits: [{ type: String }],
  workMode: { type: String, enum: ['On-site', 'Remote', 'Hybrid'], default: 'On-site' },
}, { timestamps: true });

jobSchema.index({ title: 'text', description: 'text', skills: 'text' });

module.exports = mongoose.model('Job', jobSchema);
