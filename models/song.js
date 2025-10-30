const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  artist: {
    type: String,
    required: true
  },
  album: {
    type: String
  },
  genre: {
    type: String,
    required: true
  },
  duration: {
    type: String
  },
  releaseYear: {
    type: Number
  },
  audioUrl: {
    type: String
  },
  imageUrl: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Song', songSchema);
