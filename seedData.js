const mongoose = require('mongoose');
const Festival = require('./models/festival');
const Song = require('./models/song');
const News = require('./models/news');
const Playlist = require('./models/playlist');
const connectDB = require('./config/database');

// Indian festivals and music events data
const festivalsData = [
  // Indian Festivals
  {
    name: 'Dussehra',
    date: new Date('2025-10-22'),
    location: 'All over India',
    time: 'All Day',
    description: 'Victory of good over evil, celebrated with Ram Leela performances',
    category: 'Indian Festival'
  },
  {
    name: 'Diwali',
    date: new Date('2025-11-01'),
    location: 'All over India',
    time: 'All Day',
    description: 'Festival of lights, celebrating prosperity and the victory of light over darkness',
    category: 'Indian Festival'
  },
  {
    name: 'Holi',
    date: new Date('2026-03-14'),
    location: 'All over India',
    time: 'All Day',
    description: 'Festival of colors, celebrating spring and new beginnings',
    category: 'Indian Festival'
  },
  {
    name: 'Navratri',
    date: new Date('2025-10-13'),
    location: 'Gujarat, India',
    time: '9 Days',
    description: 'Nine nights of dance, music and devotion with Garba and Dandiya',
    category: 'Indian Festival'
  },
  {
    name: 'Ganesh Chaturthi',
    date: new Date('2025-08-27'),
    location: 'Maharashtra, India',
    time: '10 Days',
    description: 'Celebrating Lord Ganesha with music, dance and processions',
    category: 'Indian Festival'
  },
  {
    name: 'Pongal',
    date: new Date('2026-01-14'),
    location: 'Tamil Nadu, India',
    time: 'All Day',
    description: 'Harvest festival with traditional music and celebrations',
    category: 'Indian Festival'
  },
  {
    name: 'Onam',
    date: new Date('2025-09-05'),
    location: 'Kerala, India',
    time: '10 Days',
    description: 'Kerala harvest festival with traditional music and boat races',
    category: 'Indian Festival'
  },
  {
    name: 'Eid-ul-Fitr',
    date: new Date('2025-03-31'),
    location: 'All over India',
    time: 'All Day',
    description: 'Celebration after Ramadan with prayers and festivities',
    category: 'Indian Festival'
  },
  {
    name: 'Makar Sankranti',
    date: new Date('2026-01-14'),
    location: 'All over India',
    time: 'All Day',
    description: 'Harvest festival with kite flying and traditional celebrations',
    category: 'Indian Festival'
  },
  {
    name: 'Baisakhi',
    date: new Date('2026-04-13'),
    location: 'Punjab, India',
    time: 'All Day',
    description: 'Punjabi harvest festival with Bhangra music and dance',
    category: 'Indian Festival'
  },
  // Music Festivals
  {
    name: 'Rock Festival 2025',
    date: new Date('2025-10-25'),
    location: 'Mumbai, India',
    time: '6:00 PM - 11:00 PM',
    description: 'Biggest rock music festival featuring international and local bands',
    category: 'Music Festival'
  },
  {
    name: 'Jazz Night',
    date: new Date('2025-11-05'),
    location: 'Delhi, India',
    time: '7:30 PM - 10:30 PM',
    description: 'Smooth jazz evening with renowned artists',
    category: 'Music Festival'
  },
  {
    name: 'Electronic Music Festival',
    date: new Date('2025-11-15'),
    location: 'Bangalore, India',
    time: '8:00 PM - 2:00 AM',
    description: 'EDM and techno music festival',
    category: 'Music Festival'
  },
  {
    name: 'Classical Music Concert',
    date: new Date('2025-12-01'),
    location: 'Chennai, India',
    time: '5:00 PM - 9:00 PM',
    description: 'Indian classical music performances',
    category: 'Cultural Event'
  },
  {
    name: 'Sunburn Festival',
    date: new Date('2025-12-28'),
    location: 'Goa, India',
    time: '4:00 PM - 4:00 AM',
    description: 'Asia\'s biggest EDM festival',
    category: 'Music Festival'
  }
];

// Sample Songs Data
const songsData = [
  {
    title: 'Sample Playable Song',
    artist: 'SoundHelix',
    album: 'Demo Album',
    genre: 'Other',
    duration: '6:13',
    releaseYear: 2025,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Musical_notes.png'
  }
];

// Sample News Data
const newsData = [
  {
    title: 'New Album Release: AR Rahman\'s Symphony of India',
    content: 'Oscar-winning composer AR Rahman is set to release his latest album "Symphony of India" next month. The album features a unique blend of classical Indian music with contemporary orchestral arrangements. It includes collaborations with international artists and promises to be a musical journey celebrating India\'s cultural diversity.',
    author: 'Priya Mehta',
    category: 'Album Release',
    publishDate: new Date('2025-10-12')
  },
  {
    title: 'Sunburn Festival 2025 Lineup Announced',
    content: 'Asia\'s biggest EDM festival, Sunburn, has unveiled its stellar lineup for 2025. The festival will feature top international DJs including Martin Garrix, David Guetta, and Armin van Buuren. The three-day festival in Goa promises to be bigger than ever with multiple stages and over 50 artists performing.',
    author: 'Vikram Singh',
    category: 'Concert',
    publishDate: new Date('2025-10-10')
  },
  {
    title: 'Bollywood Music Breaks Streaming Records',
    content: 'Recent statistics show that Bollywood music has broken all streaming records in 2025, with over 50 billion streams globally. Songs from films like Brahmastra, Jawan, and Pathaan have dominated charts worldwide. This marks a significant milestone for the Indian music industry on the global stage.',
    author: 'Anita Desai',
    category: 'Industry News',
    publishDate: new Date('2025-10-08')
  },
  {
    title: 'Classical Music Revival: Younger Generation Shows Interest',
    content: 'A surprising trend has emerged in India\'s music scene - younger audiences are showing increased interest in classical music. Concert halls are reporting record attendance for classical performances, and online platforms are seeing a surge in classical music streams. Music educators attribute this to better accessibility and fusion experiments.',
    author: 'Suresh Kumar',
    category: 'Industry News',
    publishDate: new Date('2025-10-05')
  }
];

// Seed the database
const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Festival.deleteMany({});
    await Song.deleteMany({});
    await News.deleteMany({});
    await Playlist.deleteMany({});
    console.log('Cleared existing data');
    
    // Insert festivals
    await Festival.insertMany(festivalsData);
    console.log('✓ Festivals seeded successfully');
    
    // Insert songs
    const songs = await Song.insertMany(songsData);
    console.log('✓ Songs seeded successfully');
    
    // Insert news
    await News.insertMany(newsData);
    console.log('✓ News seeded successfully');
    
    // Create sample playlists
    const playlist1 = new Playlist({
      name: 'Arijit Singh Hits',
      description: 'Best of Arijit Singh - The King of Romance',
      creator: 'Admin',
      songs: songs.filter(s => s.artist === 'Arijit Singh').map(s => s._id),
      isPublic: true
    });
    
    
    await playlist1.save();
    await playlist2.save();
    console.log('✓ Playlists created successfully');
    
    console.log('\n========================================');
    console.log('Database seeded successfully!');
    console.log('========================================');
    console.log(`- ${festivalsData.length} festivals`);
    console.log(`- ${songsData.length} songs`);
    console.log(`- ${newsData.length} news articles`);
    console.log('- 2 playlists');
    console.log('========================================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
