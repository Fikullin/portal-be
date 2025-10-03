const { Sequelize } = require('sequelize');
const sequelize = require('../database/sequelize');

const db = {};

// Import models
db.User = require('./User')(sequelize, Sequelize.DataTypes);
db.News = require('./News')(sequelize, Sequelize.DataTypes);
db.Contact = require('./Contact')(sequelize, Sequelize.DataTypes);

// Add sequelize instance and Sequelize constructor to db object
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
