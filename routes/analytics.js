const express = require('express');
const router = express.Router();

/* GET analytics page with real-time festival charts */
router.get('/', function(req, res, next) {
  res.render('analytics/index', { 
    title: 'Festival Analytics - Real-Time Dashboard'
  });
});

module.exports = router;
