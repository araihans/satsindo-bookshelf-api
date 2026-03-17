const { Borrowing, Book } = require('../models');

exports.createBorrowing = async (req, res, next) => {
  try {
    const { book_id, borrower, borrowed_at, returned_at } = req.body;

    // Check if book exists
    const book = await Book.findByPk(book_id);
    if (!book) {
      return res.status(400).json({
        status: 'error',
        message: 'Book not found',
      });
    }

    // Bonus validation: returned_at cannot be earlier than borrowed_at
    if (returned_at && new Date(returned_at) < new Date(borrowed_at)) {
      return res.status(400).json({
        status: 'error',
        message: 'returned_at cannot be earlier than borrowed_at',
      });
    }

    const borrowing = await Borrowing.create({
      book_id,
      borrower,
      borrowed_at,
      returned_at,
    });

    // Fetch with book details to include in response
    const createdBorrowing = await Borrowing.findByPk(borrowing.id, {
      include: [{ model: Book, attributes: ['id', 'title', 'description', 'year', 'is_published'] }]
    });

    res.status(201).json({
      status: 'success',
      message: 'Borrowing created successfully',
      data: createdBorrowing,
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllBorrowings = async (req, res, next) => {
  try {
    const { borrower, borrowed_at, returned_at } = req.query;
    const where = {};
    if (borrower) {
      where.borrower = borrower; // exact match (case-sensitive)
      // If you want case-insensitive: use [Op.iLike]: `%${borrower}%`
    }

    const order = [];
    if (borrowed_at === 'asc' || borrowed_at === 'desc') {
      order.push(['borrowed_at', borrowed_at.toUpperCase()]);
    } else if (returned_at === 'asc' || returned_at === 'desc') {
      // Handle nulls: for asc, nulls last; for desc, nulls first (customize if needed)
      // Sequelize default: NULLS LAST for ASC, NULLS FIRST for DESC? We'll keep default.
      order.push(['returned_at', returned_at.toUpperCase()]);
    }

    const borrowings = await Borrowing.findAll({
      where,
      order,
      include: [{ model: Book, attributes: ['id', 'title', 'description', 'year', 'is_published'] }]
    });

    res.json({
      status: 'success',
      message: 'Borrowings retrieved successfully',
      data: borrowings,
    });
  } catch (error) {
    next(error);
  }
};

exports.getBorrowingById = async (req, res, next) => {
  try {
    const borrowing = await Borrowing.findByPk(req.params.id, {
      include: [{ model: Book, attributes: ['id', 'title', 'description', 'year', 'is_published'] }]
    });
    if (!borrowing) {
      return res.status(404).json({
        status: 'error',
        message: 'Borrowing not found',
      });
    }
    res.json({
      status: 'success',
      message: 'Borrowing retrieved successfully',
      data: borrowing,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateBorrowing = async (req, res, next) => {
  try {
    const borrowing = await Borrowing.findByPk(req.params.id);
    if (!borrowing) {
      return res.status(404).json({
        status: 'error',
        message: 'Borrowing not found',
      });
    }

    const { book_id, borrower, borrowed_at, returned_at } = req.body;

    // Check if book exists if book_id changes
    if (book_id !== borrowing.book_id) {
      const book = await Book.findByPk(book_id);
      if (!book) {
        return res.status(400).json({
          status: 'error',
          message: 'Book not found',
        });
      }
    }

    // Bonus validation
    if (returned_at && new Date(returned_at) < new Date(borrowed_at)) {
      return res.status(400).json({
        status: 'error',
        message: 'returned_at cannot be earlier than borrowed_at',
      });
    }

    await borrowing.update({ book_id, borrower, borrowed_at, returned_at });

    const updatedBorrowing = await Borrowing.findByPk(borrowing.id, {
      include: [{ model: Book, attributes: ['id', 'title', 'description', 'year', 'is_published'] }]
    });

    res.json({
      status: 'success',
      message: 'Borrowing updated successfully',
      data: updatedBorrowing,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteBorrowing = async (req, res, next) => {
  try {
    const borrowing = await Borrowing.findByPk(req.params.id);
    if (!borrowing) {
      return res.status(404).json({
        status: 'error',
        message: 'Borrowing not found',
      });
    }
    await borrowing.destroy();
    res.json({
      status: 'success',
      message: 'Borrowing deleted successfully',
      data: null,
    });
  } catch (error) {
    next(error);
  }
};