const Note = require('../models/Note');
const logHistory = require('../utils/logHistory');

// @desc    Create new note
// @route   POST /api/notes
export const createNote = async (req, res) => {
  try {
    const { title, content, tags, color } = req.body;

    // 1. Save Note to MongoDB Atlas
    const note = await Note.create({
      user: req.user._id,
      title,
      content,
      tags,
      color
    });

    // 2. Trigger History Log (Zinda backend logic)
    await logHistory(
      req.user._id, 
      `Created note: ${title.substring(0, 20)}...`, 
      'note'
    );

    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ message: "Note creation failed", error: error.message });
  }
};

// @desc    Delete note
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    await note.deleteOne();

    // Log the deletion to History
    await logHistory(req.user._id, `Deleted note: ${note.title}`, 'delete');

    res.json({ message: "Note removed" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};