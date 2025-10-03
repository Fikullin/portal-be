require('dotenv').config();
const db = require('../database/sequelize');
const models = require('../models');
const bcrypt = require('bcryptjs');
const { User } = models;

async function checkAdmin() {
  try {
    await db.authenticate();
    console.log('Database connected.');

    const user = await User.findOne({ where: { email: 'admin@example.com' } });
    if (user) {
      console.log('Admin user found:', user.username, user.email, user.role);
      const isValid = await bcrypt.compare('admin123', user.password);
      console.log('Password valid:', isValid);
    } else {
      console.log('Admin user not found');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkAdmin();
