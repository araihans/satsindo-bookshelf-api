const sequelize = require('../config/database');
const Book = require('./Book');
const Borrowing = require('./Borrowing');

const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');
    // Use sync({ alter: true }) to adjust columns to match models (will change date to datetime)
    await sequelize.sync({ alter: true });
    console.log('Models synced.');
  } catch (error) {
    console.error('Unable to connect to database:', error);
  }
};

module.exports = { sequelize, Book, Borrowing, initDB };