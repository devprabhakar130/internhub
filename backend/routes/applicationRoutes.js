import express from 'express';
import Application from '../models/Application.js';
import Internship from '../models/Internship.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/applications
// @desc    Create new application
// @access  Private (User)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { internshipId } = req.body;
    const userId = req.user._id;

    // Check if internship exists
    const internship = await Internship.findById(internshipId);
    if (!internship) {
      return res.status(404).json({ 
        success: false, 
        message: 'Internship not found' 
      });
    }

    // Check if application already exists
    const existingApplication = await Application.findOne({ 
      userId, 
      internshipId 
    });

    if (existingApplication) {
      return res.status(400).json({ 
        success: false, 
        message: 'You have already applied for this internship' 
      });
    }

    // Create application
    const application = await Application.create({
      userId,
      internshipId,
      status: 'Pending'
    });

    // Populate internship details
    await application.populate('internshipId', 'companyName role jobType stipend careerPageUrl logoUrl jobId');

    res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    console.error('Create application error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        message: 'You have already applied for this internship' 
      });
    }

    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error creating application' 
    });
  }
});

// @route   GET /api/applications/user
// @desc    Get user's applications
// @access  Private (User)
router.get('/user', authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id;

    const applications = await Application.find({ userId })
      .populate('internshipId', 'companyName role jobType stipend careerPageUrl logoUrl jobId')
      .sort({ appliedAt: -1 });

    res.json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    console.error('Get user applications error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error fetching applications' 
    });
  }
});

// @route   GET /api/applications/remaining
// @desc    Get internships user hasn't applied to
// @access  Private (User)
router.get('/remaining', authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all internship IDs the user has applied to
    const userApplications = await Application.find({ userId }).select('internshipId');
    const appliedInternshipIds = userApplications.map(app => app.internshipId);

    // Get all internships except those applied to
    const remainingInternships = await Internship.find({
      _id: { $nin: appliedInternshipIds }
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: remainingInternships.length,
      data: remainingInternships
    });
  } catch (error) {
    console.error('Get remaining internships error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error fetching remaining internships' 
    });
  }
});

export default router;
