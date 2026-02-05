const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true }, // e.g., "Created a new note"
  type: { 
    type: String, 
    enum: ['note', 'security', 'billing', 'account', 'delete'], 
    default: 'note' 
  },
  details: { type: Object }, // Optional: extra info store karne ke liye
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('History', historySchema);