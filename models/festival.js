const mongoose = require('mongoose');

const festivalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  category: {
    type: String,
    enum: ['Indian Festival', 'Music Festival', 'Cultural Event'],
    default: 'Music Festival'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Festival', festivalSchema);
