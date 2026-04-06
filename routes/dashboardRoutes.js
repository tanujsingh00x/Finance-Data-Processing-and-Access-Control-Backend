const router4 = require('express').Router();
const Record2 = require('../models/Record');
const { auth, authorize } = require('../middleware/auth');

// Summary
router4.get('/summary', auth, authorize(['admin','analyst','viewer']), async (req, res) => {
  const income = await Record2.aggregate([
    { $match: { type: 'income' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  const expense = await Record2.aggregate([
    { $match: { type: 'expense' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  res.json({
    totalIncome: income[0]?.total || 0,
    totalExpense: expense[0]?.total || 0,
    netBalance: (income[0]?.total || 0) - (expense[0]?.total || 0)
  });
});

// Category-wise
router4.get('/category', auth, authorize(['admin','analyst']), async (req, res) => {
  const data = await Record2.aggregate([
    { $group: { _id: '$category', total: { $sum: '$amount' } } }
  ]);
  res.json(data);
});

// Monthly trends
router4.get('/monthly', auth, authorize(['admin','analyst']), async (req, res) => {
  const data = await Record2.aggregate([
    {
      $group: {
        _id: { $month: '$date' },
        total: { $sum: '$amount' }
      }
    }
  ]);
  res.json(data);
});

// Recent activity
router4.get('/recent', auth, authorize(['admin','analyst']), async (req, res) => {
  const data = await Record2.find().sort({ date: -1 }).limit(5);
  res.json(data);
});

module.exports = router4;