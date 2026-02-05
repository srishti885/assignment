const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const auth = require('../middleware/auth');

// 1. Get all notes for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    // Sirf wahi notes jo is user ne banaye hain
    const notes = await Note.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

// 2. Create a new note
router.post('/', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({
      title,
      content,
      user: req.user.id
    });
    const note = await newNote.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

// 3. Update a note
router.put('/:id', auth, async (req, res) => {
  try {
    let note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ msg: "Note not found" });

    if (note.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: "User not authorized" });
    }

    note = await Note.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(note);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

// 4. Delete a note
router.delete('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ msg: "Note not found" });

    if (note.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: "User not authorized" });
    }

    await Note.findByIdAndDelete(req.params.id);
    res.json({ msg: "Note removed" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

module.exports = router;