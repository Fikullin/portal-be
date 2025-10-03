require('dotenv').config();
const db = require('../database/sequelize');
const models = require('../models');
const { News, User } = models;

async function checkAllData() {
  try {
    await db.authenticate();
    console.log('Database connected.');

    // Get all table names
    const [results] = await db.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
    console.log('Tables in database:');
    results.forEach(row => {
      console.log(`- ${row.table_name}`);
    });

    // Check News table
    console.log('\n=== NEWS TABLE ===');
    const allNews = await News.findAll({ order: [['id', 'ASC']] });
    console.log(`Total news: ${allNews.length}`);
    allNews.forEach(news => {
      console.log(`ID: ${news.id}, Title: ${news.title}, Category: ${news.category}, Published: ${news.publishedAt}`);
    });

    // Check Users table
    console.log('\n=== USERS TABLE ===');
    const allUsers = await User.findAll({ order: [['id', 'ASC']] });
    console.log(`Total users: ${allUsers.length}`);
    allUsers.forEach(user => {
      console.log(`ID: ${user.id}, Username: ${user.username}, Email: ${user.email}, Role: ${user.role}`);
    });

    // Check if there are other tables with data
    for (const row of results) {
      const tableName = row.table_name;
      if (tableName !== 'news' && tableName !== 'users' && tableName !== 'sequelizemeta') {
        console.log(`\n=== ${tableName.toUpperCase()} TABLE ===`);
        const [data] = await db.query(`SELECT * FROM "${tableName}"`);
        console.log(`Total records: ${data.length}`);
        if (data.length > 0) {
          data.forEach((record, index) => {
            console.log(`${index + 1}. ${JSON.stringify(record)}`);
          });
        } else {
          console.log('No data in this table.');
        }
      }
    }

    console.log('\nData check completed.');
    process.exit(0);
  } catch (error) {
    console.error('Error checking data:', error);
    process.exit(1);
  }
}

checkAllData();
