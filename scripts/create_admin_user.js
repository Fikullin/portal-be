require('dotenv').config();
const db = require('../database/sequelize');
const models = require('../models');
const bcrypt = require('bcryptjs');
const { User } = models;

async function createAdminUser() {
  try {
    await db.authenticate();
    console.log('Database connected.');

    // Drop table if exists
    await db.query('DROP TABLE IF EXISTS "users"');
    console.log('Dropped users table.');

    // Sync to recreate
    await db.sync();
    console.log('Synced database.');

    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Create admin user
    const adminUser = await User.create({
      username: 'admin',
      password: hashedPassword,
      role: 'admin', // Assuming role field exists
      email: 'admin@example.com'
    });

    console.log('Admin user created:', adminUser.username);
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}

createAdminUser();
