const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Book = require('./Book');

const Borrowing = sequelize.define('Borrowing', {
  id: {
    type: DataTypes.STRING(100),
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  book_id: {
    type: DataTypes.STRING(100),
    allowNull: false,
    references: {
      model: Book,
      key: 'id',
    },
  },
  borrower: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  borrowed_at: {
    type: DataTypes.DATE, // DATETIME in MySQL
    allowNull: false,
  },
  returned_at: {
    type: DataTypes.DATE,
    allowNull: true, // dump says NOT NULL, but examples allow null. We'll allow null for flexibility.
  },
}, {
  timestamps: false, // no created_at/updated_at here
  underscored: true,
});

// Associations
Book.hasMany(Borrowing, { foreignKey: 'book_id' });
Borrowing.belongsTo(Book, { foreignKey: 'book_id' });

module.exports = Borrowing;