const express = require('express');
const router = express.Router();
const Design = require('../models/Design');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, page = 1, limit = 12 } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    if (search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { tags: { $in: [search] } }];
    if (minPrice || maxPrice) { filter['priceRange.min'] = {}; if (minPrice) filter['priceRange.min'].$gte = Number(minPrice); if (maxPrice) filter['priceRange.max'] = { $lte: Number(maxPrice) }; }
    const designs = await Design.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await Design.countDocuments(filter);
    res.json({ designs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) { res.status(500).json({ message: 'Failed to fetch designs' }); }
});

router.get('/:id', async (req, res) => {
  try {
    const design = await Design.findById(req.params.id);
    if (!design) return res.status(404).json({ message: 'Design not found' });
    res.json({ design });
  } catch (err) { res.status(500).json({ message: 'Failed to fetch design' }); }
});

module.exports = router;
