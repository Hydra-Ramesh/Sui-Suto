const express = require('express');
const router = express.Router();
const Design = require('../models/Design');
const { protect } = require('../middleware/auth');

// POST /api/favorites/:designId — Toggle favorite
router.post('/:designId', protect, async (req, res) => {
  try {
    const design = await Design.findById(req.params.designId);
    if (!design) return res.status(404).json({ message: 'Design not found' });

    const idx = design.favorites.indexOf(req.user._id);
    if (idx > -1) {
      design.favorites.splice(idx, 1);
    } else {
      design.favorites.push(req.user._id);
    }
    await design.save();
    res.json({ isFavorited: idx === -1, totalFavorites: design.favorites.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to toggle favorite' });
  }
});

// GET /api/favorites/my — User's favorite designs
router.get('/my', protect, async (req, res) => {
  try {
    const designs = await Design.find({ favorites: req.user._id }).sort({ createdAt: -1 });
    res.json({ designs });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch favorites' });
  }
});

module.exports = router;
