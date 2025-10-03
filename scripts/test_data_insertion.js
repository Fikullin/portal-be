require('dotenv').config();
const db = require('../database/sequelize');
const models = require('../models');
const { News, User } = models;

async function testDataInsertion() {
  try {
    await db.authenticate();
    console.log('Database connected.');

    // Sync database
    await db.sync();
    console.log('Database synced.');

    // Create a test news
    const testNews = await News.create({
      title: 'Test News Title',
      description: 'This is a test news description to check if data enters the database.',
      url: 'https://example.com/test-news',
      image: '/uploads/test-image.jpg',
      source: 'Test Source',
      category: 'umum'
    });
    console.log('Test news created:', testNews.title);

    // Create a test user
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('testpass', 10);
    const testUser = await User.create({
      username: 'testuser',
      password: hashedPassword,
      email: 'test@example.com',
      role: 'reporter'
    });
    console.log('Test user created:', testUser.username);

    // Fetch all news
    const allNews = await News.findAll();
    console.log('Total news in database:', allNews.length);
    allNews.forEach(news => {
      console.log(`- ID: ${news.id}, Title: ${news.title}`);
    });

    // Fetch all users
    const allUsers = await User.findAll();
    console.log('Total users in database:', allUsers.length);
    allUsers.forEach(user => {
      console.log(`- ID: ${user.id}, Username: ${user.username}, Email: ${user.email}`);
    });

    console.log('Data insertion test completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error in data insertion test:', error);
    process.exit(1);
  }
}

testDataInsertion();
