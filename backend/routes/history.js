const express = require('express');
const router = express.Router();
const History = require('../models/History');
const auth = require('../middleware/auth');

// GET all history for user
router.get('/', auth, async (req, res) => {
  try {
    const activities = await History.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

// DELETE/Clear history
router.delete('/', auth, async (req, res) => {
  try {
    await History.deleteMany({ user: req.user.id });
    res.json({ msg: "History cleared" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

module.exports = router;