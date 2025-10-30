const express = require('express');
const router = express.Router();
const News = require('../models/news');

// READ - Get all news
router.get('/', async (req, res) => {
  try {
    const news = await News.find().sort({ publishDate: -1 });
    res.render('news/index', { 
      title: 'News - MusicHubApp',
      news: news
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.render('news/index', { 
      title: 'News - MusicHubApp',
      news: []
    });
  }
});

// CREATE - Show add news form
router.get('/add', (req, res) => {
  res.render('news/add', { title: 'Add News - MusicHubApp' });
});

// CREATE - Add new news
router.post('/add', async (req, res) => {
  try {
    const newNews = new News({
      title: req.body.title,
      content: req.body.content,
      author: req.body.author,
      category: req.body.category,
      imageUrl: req.body.imageUrl,
      publishDate: req.body.publishDate || Date.now()
    });
    await newNews.save();
    res.redirect('/news');
  } catch (error) {
    console.error('Error adding news:', error);
    res.redirect('/news/add');
  }
});

// UPDATE - Show edit news form
router.get('/edit/:id', async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    res.render('news/edit', { 
      title: 'Edit News - MusicHubApp',
      news: news
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.redirect('/news');
  }
});

// UPDATE - Update news
router.post('/edit/:id', async (req, res) => {
  try {
    await News.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      content: req.body.content,
      author: req.body.author,
      category: req.body.category,
      imageUrl: req.body.imageUrl,
      publishDate: req.body.publishDate
    });
    res.redirect('/news');
  } catch (error) {
    console.error('Error updating news:', error);
    res.redirect('/news/edit/' + req.params.id);
  }
});

// DELETE - Delete news
router.post('/delete/:id', async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id);
    res.redirect('/news');
  } catch (error) {
    console.error('Error deleting news:', error);
    res.redirect('/news');
  }
});

module.exports = router;
