const express = require('express');
const router = express.Router();
const Playlist = require('../models/playlist');
const Song = require('../models/song');

// READ - Get all playlists
router.get('/', async (req, res) => {
  try {
    const playlists = await Playlist.find().populate('songs').sort({ createdAt: -1 });
    res.render('playlists/index', { 
      title: 'Playlists - MusicHubApp',
      playlists: playlists
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.render('playlists/index', { 
      title: 'Playlists - MusicHubApp',
      playlists: []
    });
  }
});

// READ - View single playlist
router.get('/view/:id', async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id).populate('songs');
    res.render('playlists/view', { 
      title: playlist.name + ' - MusicHubApp',
      playlist: playlist
    });
  } catch (error) {
    console.error('Error fetching playlist:', error);
    res.redirect('/playlists');
  }
});

// CREATE - Show add playlist form
router.get('/add', async (req, res) => {
  try {
    const songs = await Song.find().sort({ title: 1 });
    res.render('playlists/add', { 
      title: 'Create Playlist - MusicHubApp',
      songs: songs
    });
  } catch (error) {
    console.error('Error:', error);
    res.redirect('/playlists');
  }
});

// CREATE - Add new playlist
router.post('/add', async (req, res) => {
  try {
    const songIds = req.body.songs || [];
    const newPlaylist = new Playlist({
      name: req.body.name,
      description: req.body.description,
      creator: req.body.creator || 'Admin',
      songs: Array.isArray(songIds) ? songIds : [songIds],
      imageUrl: req.body.imageUrl,
      isPublic: req.body.isPublic === 'on'
    });
    await newPlaylist.save();
    res.redirect('/playlists');
  } catch (error) {
    console.error('Error adding playlist:', error);
    res.redirect('/playlists/add');
  }
});

// UPDATE - Show edit playlist form
router.get('/edit/:id', async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id).populate('songs');
    const allSongs = await Song.find().sort({ title: 1 });
    res.render('playlists/edit', { 
      title: 'Edit Playlist - MusicHubApp',
      playlist: playlist,
      allSongs: allSongs
    });
  } catch (error) {
    console.error('Error fetching playlist:', error);
    res.redirect('/playlists');
  }
});

// UPDATE - Update playlist
router.post('/edit/:id', async (req, res) => {
  try {
    const songIds = req.body.songs || [];
    await Playlist.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      description: req.body.description,
      creator: req.body.creator,
      songs: Array.isArray(songIds) ? songIds : [songIds],
      imageUrl: req.body.imageUrl,
      isPublic: req.body.isPublic === 'on'
    });
    res.redirect('/playlists');
  } catch (error) {
    console.error('Error updating playlist:', error);
    res.redirect('/playlists/edit/' + req.params.id);
  }
});

// DELETE - Delete playlist
router.post('/delete/:id', async (req, res) => {
  try {
    await Playlist.findByIdAndDelete(req.params.id);
    res.redirect('/playlists');
  } catch (error) {
    console.error('Error deleting playlist:', error);
    res.redirect('/playlists');
  }
});

module.exports = router;
