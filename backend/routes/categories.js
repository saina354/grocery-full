const express = require('express');
const router  = express.Router();
const Product = require('../models/Product');

// ─── GET /api/categories ──────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const categories = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort:  { count: -1 } },
    ]);
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
