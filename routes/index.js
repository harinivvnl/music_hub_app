const express = require('express');
const router = express.Router();
const Festival = require('../models/festival');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home - MusicHubApp' });
});

/* GET music page - redirect to songs */
router.get('/music', function(req, res, next) {
  res.redirect('/songs');
});

// Note: The authenticated festivals management page with real-time analytics
// is served by routes/festivals.js at /festivals. We intentionally do not
// handle /festivals here to avoid route conflicts.

module.exports = router;
