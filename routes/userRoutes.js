const router2 = require('express').Router();
const User2 = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

router2.get('/', auth, authorize(['admin']), async (req, res) => {
  const users = await User2.find();
  res.json(users);
});

router2.patch('/:id', auth, authorize(['admin']), async (req, res) => {
  const user = await User2.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

module.exports = router2;