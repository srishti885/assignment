const History = require('../models/History');

const logHistory = async (userId, action, type) => {
  try {
    await History.create({ user: userId, action, type });
  } catch (err) {
    console.error("History log failed:", err);
  }
};

module.exports = logHistory;