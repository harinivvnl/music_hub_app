var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var connectDB = require('./config/database');
var session = require('express-session');
var MongoStore = require('connect-mongo');
var { exposeUser } = require('./middleware/auth');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var songsRouter = require('./routes/songs');
var newsRouter = require('./routes/news');
var playlistsRouter = require('./routes/playlists');
var festivalsRouter = require('./routes/festivals');
var authRouter = require('./routes/auth');
var { requireLogin } = require('./middleware/auth');

var app = express();

// Connect to MongoDB
connectDB();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Sessions
app.use(session({
  secret: 'musichub_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 },
  store: MongoStore.create({ mongoUrl: 'mongodb://localhost:27017/music_hub_db' })
}));

// Expose user to views
app.use(exposeUser);

app.use('/', indexRouter);
app.use(authRouter);
app.use('/users', usersRouter);
app.use('/songs', requireLogin, songsRouter);
app.use('/news', requireLogin, newsRouter);
app.use('/playlists', requireLogin, playlistsRouter);
app.use('/festivals', requireLogin, festivalsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
