const { Sequelize } = require('sequelize');
const sequelize = require('../database/sequelize');

const db = {};

// Import models
db.User = require('./User')(sequelize);

// Add sequelize instance and Sequelize constructor to db object
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
