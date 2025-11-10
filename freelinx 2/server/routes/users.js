const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/users/profile/:id
// @desc    Get user profile
// @access  Public
router.get('/profile/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, bio, skills, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, bio, skills, avatar },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/users/portfolio
// @desc    Add portfolio item
// @access  Private (Freelancer only)
router.post('/portfolio', protect, async (req, res) => {
  try {
    const { title, description, imageUrl, projectUrl } = req.body;

    const user = await User.findById(req.user.id);
    
    user.portfolio.push({
      title,
      description,
      imageUrl,
      projectUrl
    });

    await user.save();

    res.json({ success: true, portfolio: user.portfolio });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/users/portfolio/:itemId
// @desc    Delete portfolio item
// @access  Private
router.delete('/portfolio/:itemId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    user.portfolio = user.portfolio.filter(
      item => item._id.toString() !== req.params.itemId
    );

    await user.save();

    res.json({ success: true, portfolio: user.portfolio });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
