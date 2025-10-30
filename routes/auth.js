const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Demo user (in-memory). For production, use a DB model.
// Password can be overridden via env DEMO_ADMIN_PASSWORD. Default aligned with login form.
const DEMO_PASSWORD = process.env.DEMO_ADMIN_PASSWORD || 'Doraemon_bora';
const demoUser = {
  username: 'admin',
  // password: Doraemon_bora (or DEMO_ADMIN_PASSWORD)
  passwordHash: bcrypt.hashSync(DEMO_PASSWORD, 10)
};

router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('auth/login', { title: 'Sign In' });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === demoUser.username && bcrypt.compareSync(password, demoUser.passwordHash)) {
    req.session.user = { username };
    return res.redirect('/');
  }
  return res.status(401).render('auth/login', { title: 'Sign In', error: 'Invalid credentials' });
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;
