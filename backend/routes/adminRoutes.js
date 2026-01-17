import express from 'express';
import { body, validationResult } from 'express-validator';
import Internship from '../models/Internship.js';
import Application from '../models/Application.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Apply auth and admin role middleware to all routes
router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

// @route   POST /api/admin/internships
// @desc    Add new internship
// @access  Private (Admin)
router.post('/internships', [
  body('jobId').trim().notEmpty().withMessage('Job ID is required'),
  body('companyName').trim().notEmpty().withMessage('Company name is required'),
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('jobType').isIn(['Remote', 'Onsite', 'Hybrid']).withMessage('Job type must be Remote, Onsite, or Hybrid'),
  body('stipend').trim().notEmpty().withMessage('Stipend is required'),
  body('careerPageUrl').isURL().withMessage('Please provide a valid URL')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { jobId, companyName, role, jobType, stipend, careerPageUrl, logoUrl } = req.body;

    const internship = await Internship.create({
      jobId,
      companyName,
      role,
      jobType,
      stipend,
      careerPageUrl,
      logoUrl: logoUrl || ''
    });

    res.status(201).json({
      success: true,
      data: internship
    });
  } catch (error) {
    console.error('Create internship error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        message: 'Job ID already exists' 
      });
    }

    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error creating internship' 
    });
  }
});

// @route   DELETE /api/admin/internships/:id
// @desc    Delete internship
// @access  Private (Admin)
router.delete('/internships/:id', async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ 
        success: false, 
        message: 'Internship not found' 
      });
    }

    // Delete associated applications
    await Application.deleteMany({ internshipId: internship._id });

    await internship.deleteOne();

    res.json({
      success: true,
      message: 'Internship deleted successfully'
    });
  } catch (error) {
    console.error('Delete internship error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error deleting internship' 
    });
  }
});

// @route   GET /api/admin/internships
// @desc    Get all internships (Admin view)
// @access  Private (Admin)
router.get('/internships', async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: internships.length,
      data: internships
    });
  } catch (error) {
    console.error('Get internships error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error fetching internships' 
    });
  }
});

// @route   GET /api/admin/applications
// @desc    Get all applications
// @access  Private (Admin)
router.get('/applications', async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('userId', 'name email')
      .populate('internshipId', 'companyName role jobType stipend careerPageUrl logoUrl jobId')
      .sort({ appliedAt: -1 });

    res.json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error fetching applications' 
    });
  }
});

// @route   PUT /api/admin/applications/:id/status
// @desc    Update application status
// @access  Private (Admin)
router.put('/applications/:id/status', [
  body('status').isIn(['Pending', 'Approved', 'Rejected']).withMessage('Status must be Pending, Approved, or Rejected')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { status } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ 
        success: false, 
        message: 'Application not found' 
      });
    }

    application.status = status;
    await application.save();

    await application.populate('userId', 'name email');
    await application.populate('internshipId', 'companyName role jobType stipend careerPageUrl logoUrl jobId');

    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating application status' 
    });
  }
});

export default router;
