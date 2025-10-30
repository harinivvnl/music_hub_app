module.exports.requireLogin = function(req, res, next) {
  if (req.session && req.session.user) {
    res.locals.user = req.session.user;
    return next();
  }
  return res.redirect('/login');
};

module.exports.exposeUser = function(req, res, next) {
  res.locals.user = req.session ? req.session.user : null;
  next();
};
