import mongoose from 'mongoose';

const internshipSchema = new mongoose.Schema({
  jobId: {
    type: String,
    required: [true, 'Job ID is required'],
    unique: true,
    trim: true
  },
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true
  },
  jobType: {
    type: String,
    enum: ['Remote', 'Onsite', 'Hybrid'],
    required: [true, 'Job type is required']
  },
  stipend: {
    type: String,
    required: [true, 'Stipend is required'],
    trim: true
  },
  careerPageUrl: {
    type: String,
    required: [true, 'Career page URL is required'],
    trim: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid URL'
    }
  },
  logoUrl: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

// Index for faster queries
internshipSchema.index({ companyName: 1 });
internshipSchema.index({ jobType: 1 });

const Internship = mongoose.model('Internship', internshipSchema);

export default Internship;
