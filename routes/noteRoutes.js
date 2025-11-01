const express = require('express');
const router = express.Router();
const Note = require('../models/data');
router.get('/', async (req, res) => {
  try {
    const newNote = await Note.find();
    res.json(newNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    console.log(req.body)
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    console.log(newNote)
    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
  
});
router.delete('/api/notes/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
