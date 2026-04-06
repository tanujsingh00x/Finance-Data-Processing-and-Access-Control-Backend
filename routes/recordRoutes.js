const router3 = require('express').Router();
const Record = require('../models/Record');
const { auth, authorize } = require('../middleware/auth');

// Create
router3.post('/', auth, authorize(['admin']), async (req, res) => {
  const record = await Record.create({ ...req.body, createdBy: req.user.id });
  res.json(record);
});

// Read with filtering + pagination
router3.get('/', auth, authorize(['admin','analyst']), async (req, res) => {
  const filters = {};

  if (req.query.type) filters.type = req.query.type;
  if (req.query.category) filters.category = req.query.category;

  if (req.query.startDate && req.query.endDate) {
    filters.date = {
      $gte: new Date(req.query.startDate),
      $lte: new Date(req.query.endDate)
    };
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  const records = await Record.find(filters)
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(records);
});

// Update
router3.put('/:id', auth, authorize(['admin']), async (req, res) => {
  const record = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(record);
});

// Delete
router3.delete('/:id', auth, authorize(['admin']), async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router3;
