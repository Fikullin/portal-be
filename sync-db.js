const db = require('./database/sequelize');
const models = require('./models');

async function syncDatabase() {
  try {
    console.log('Syncing database...');
    await db.sync({ force: true });
    console.log('Database synced successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error syncing database:', error);
    process.exit(1);
  }
}

syncDatabase();
