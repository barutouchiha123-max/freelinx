const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Bid = require('../models/Bid');
const Project = require('../models/Project');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/bids
// @desc    Create a bid on a project
// @access  Private (Freelancer only)
router.post('/', [
  protect,
  authorize('freelancer'),
  body('project').notEmpty().withMessage('Project ID is required'),
  body('amount').isNumeric().withMessage('Amount must be a number'),
  body('proposal').isLength({ min: 50 }).withMessage('Proposal must be at least 50 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { project, amount, deliveryTime, proposal, attachments } = req.body;

    // Check if project exists
    const projectExists = await Project.findById(project);
    if (!projectExists) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Check if already bid
    const existingBid = await Bid.findOne({ project, freelancer: req.user.id });
    if (existingBid) {
      return res.status(400).json({ message: 'You have already bid on this project' });
    }

    const bid = await Bid.create({
      project,
      freelancer: req.user.id,
      amount,
      deliveryTime,
      proposal,
      attachments: attachments || []
    });

    // Add bid to project
    await Project.findByIdAndUpdate(project, {
      $push: { bids: bid._id }
    });

    res.status(201).json({ success: true, bid });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/bids/project/:projectId
// @desc    Get all bids for a project
// @access  Private (Client - own projects)
router.get('/project/:projectId', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Only project owner can see bids
    if (project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const bids = await Bid.find({ project: req.params.projectId })
      .populate('freelancer', 'name avatar rating skills completedProjects');

    res.json({ success: true, count: bids.length, bids });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/bids/my-bids
// @desc    Get freelancer's bids
// @access  Private (Freelancer only)
router.get('/my-bids', protect, authorize('freelancer'), async (req, res) => {
  try {
    const bids = await Bid.find({ freelancer: req.user.id })
      .populate('project', 'title budget status client')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bids.length, bids });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/bids/:id/accept
// @desc    Accept a bid
// @access  Private (Client only)
router.put('/:id/accept', protect, authorize('client'), async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.id).populate('project');
    
    if (!bid) {
      return res.status(404).json({ message: 'Bid not found' });
    }

    // Check if user owns the project
    if (bid.project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    bid.status = 'accepted';
    await bid.save();

    // Update project
    await Project.findByIdAndUpdate(bid.project._id, {
      status: 'in-progress',
      assignedTo: bid.freelancer
    });

    res.json({ success: true, bid });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
