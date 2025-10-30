const express = require('express');
const router = express.Router();
const Song = require('../models/song');

// READ - Get all songs
router.get('/', async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.render('songs/index', { 
      title: 'Songs - MusicHubApp',
      songs: songs
    });
  } catch (error) {
    console.error('Error fetching songs:', error);
    res.render('songs/index', { 
      title: 'Songs - MusicHubApp',
      songs: []
    });
  }
});

// CREATE - Show add song form
router.get('/add', (req, res) => {
  res.render('songs/add', { title: 'Add Song - MusicHubApp' });
});

// CREATE - Add new song
router.post('/add', async (req, res) => {
  try {
    const newSong = new Song({
      title: req.body.title,
      artist: req.body.artist,
      album: req.body.album,
      genre: req.body.genre,
      duration: req.body.duration,
      releaseYear: req.body.releaseYear,
      audioUrl: req.body.audioUrl,
      imageUrl: req.body.imageUrl
    });
    await newSong.save();
    res.redirect('/songs');
  } catch (error) {
    console.error('Error adding song:', error);
    res.redirect('/songs/add');
  }
});

// UPDATE - Show edit song form
router.get('/edit/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    res.render('songs/edit', { 
      title: 'Edit Song - MusicHubApp',
      song: song
    });
  } catch (error) {
    console.error('Error fetching song:', error);
    res.redirect('/songs');
  }
});

// UPDATE - Update song
router.post('/edit/:id', async (req, res) => {
  try {
    await Song.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      artist: req.body.artist,
      album: req.body.album,
      genre: req.body.genre,
      duration: req.body.duration,
      releaseYear: req.body.releaseYear,
      audioUrl: req.body.audioUrl,
      imageUrl: req.body.imageUrl
    });
    res.redirect('/songs');
  } catch (error) {
    console.error('Error updating song:', error);
    res.redirect('/songs/edit/' + req.params.id);
  }
});

// DELETE - Delete song
router.post('/delete/:id', async (req, res) => {
  try {
    await Song.findByIdAndDelete(req.params.id);
    res.redirect('/songs');
  } catch (error) {
    console.error('Error deleting song:', error);
    res.redirect('/songs');
  }
});

module.exports = router;
