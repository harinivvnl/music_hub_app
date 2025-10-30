const mongoose = require('mongoose');
const Festival = require('./models/festival');

mongoose.connect('mongodb://127.0.0.1:27017/musicHubDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const festivals = [
  {
    name: 'Diwali',
    date: new Date('2025-11-05'),
    location: 'India',
    time: '6:00 PM',
    category: 'Indian Festival',
    description: 'Festival of Lights'
  },
  {
    name: 'Christmas Concert',
    date: new Date('2025-12-25'),
    location: 'New York',
    time: '8:00 PM',
    category: 'Music Festival',
    description: 'Annual Christmas music concert'
  },
  {
    name: 'Holi',
    date: new Date('2026-03-14'),
    location: 'India',
    time: '10:00 AM',
    category: 'Indian Festival',
    description: 'Festival of Colors'
  },
  {
    name: 'Thanksgiving Music Fest',
    date: new Date('2025-11-27'),
    location: 'USA',
    time: '12:00 PM',
    category: 'Cultural Event',
    description: 'Harvest festival celebration with live music'
  },
  {
    name: 'New Year Music Bash',
    date: new Date('2025-12-31'),
    location: 'Times Square',
    time: '11:00 PM',
    category: 'Music Festival',
    description: 'New Year Eve celebration with live performances'
  },
  {
    name: 'Navratri',
    date: new Date('2025-10-30'),
    location: 'Gujarat, India',
    time: '7:00 PM',
    category: 'Indian Festival',
    description: 'Nine nights of dance and celebration'
  },
  {
    name: 'Jazz Fest',
    date: new Date('2025-11-15'),
    location: 'New Orleans',
    time: '5:00 PM',
    category: 'Music Festival',
    description: 'Annual jazz music festival'
  }
];

async function seed() {
  try {
    await Festival.deleteMany({});
    await Festival.insertMany(festivals);
    console.log('✅ Festivals seeded successfully!');
    console.log('Total festivals:', festivals.length);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding festivals:', err);
    process.exit(1);
  }
}

seed();
