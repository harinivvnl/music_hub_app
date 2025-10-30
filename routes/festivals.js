const express = require('express');
const router = express.Router();
const Festival = require('../models/festival');

// READ - List all festivals
router.get('/', async (req, res) => {
  try {
    const festivals = await Festival.find().sort({ date: 1 });
    res.render('festivals/manage', { title: 'Manage Festivals', festivals });
  } catch (error) {
    res.render('festivals/manage', { title: 'Manage Festivals', festivals: [] });
  }
});

// CREATE - Show add festival form
router.get('/add', (req, res) => {
  res.render('festivals/add', { title: 'Add Festival' });
});

// CREATE - Add new festival
router.post('/add', async (req, res) => {
  try {
    const newFestival = new Festival({
      name: req.body.name,
      date: req.body.date,
      location: req.body.location,
      time: req.body.time,
      description: req.body.description,
      category: req.body.category
    });
    await newFestival.save();
    res.redirect('/festivals');
  } catch (error) {
    res.redirect('/festivals/add');
  }
});

// UPDATE - Show edit festival form
router.get('/edit/:id', async (req, res) => {
  try {
    const festival = await Festival.findById(req.params.id);
    res.render('festivals/edit', { title: 'Edit Festival', festival });
  } catch (error) {
    res.redirect('/festivals');
  }
});

// UPDATE - Update festival
router.post('/edit/:id', async (req, res) => {
  try {
    await Festival.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      date: req.body.date,
      location: req.body.location,
      time: req.body.time,
      description: req.body.description,
      category: req.body.category
    });
    res.redirect('/festivals');
  } catch (error) {
    res.redirect('/festivals/edit/' + req.params.id);
  }
});

// DELETE - Delete festival
router.post('/delete/:id', async (req, res) => {
  try {
    await Festival.findByIdAndDelete(req.params.id);
    res.redirect('/festivals');
  } catch (error) {
    res.redirect('/festivals');
  }
});

module.exports = router;
