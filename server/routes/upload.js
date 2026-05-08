const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const { protect } = require('../middleware/auth');

// POST /api/upload — Upload single image
router.post('/', protect, (req, res, next) => {
  req.uploadFolder = req.query.folder || 'sui-suto/general';
  next();
}, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.json({
    url: req.file.path,
    publicId: req.file.filename,
  });
});

// POST /api/upload/multiple — Upload multiple images (max 5)
router.post('/multiple', protect, (req, res, next) => {
  req.uploadFolder = req.query.folder || 'sui-suto/general';
  next();
}, upload.array('images', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: 'No files uploaded' });
  }
  const files = req.files.map((f) => ({
    url: f.path,
    publicId: f.filename,
  }));
  res.json({ files });
});

module.exports = router;
