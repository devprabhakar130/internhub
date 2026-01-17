import express from 'express';
import Internship from '../models/Internship.js';

const router = express.Router();

// @route   GET /api/internships
// @desc    Get all internships
// @access  Public
router.get('/', async (req, res) => {
  try {
    console.log('[API] GET /api/internships - Fetching all internships...');
    const internships = await Internship.find().sort({ createdAt: -1 });
    
    console.log(`[API] Found ${internships.length} internships in database`);

    const response = {
      success: true,
      count: internships.length,
      data: internships
    };
    
    if (internships.length > 0) {
      console.log('[API] Sample internships:', internships.slice(0, 3).map(i => ({ 
        id: i._id, 
        jobId: i.jobId, 
        company: i.companyName 
      })));
    }

    res.json(response);
  } catch (error) {
    console.error('[API] Get internships error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error fetching internships' 
    });
  }
});

// @route   GET /api/internships/:id
// @desc    Get single internship
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ 
        success: false, 
        message: 'Internship not found' 
      });
    }

    res.json({
      success: true,
      data: internship
    });
  } catch (error) {
    console.error('Get internship error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error fetching internship' 
    });
  }
});

export default router;
