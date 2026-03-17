const { Book } = require('../models');
const generateSlug = require('../utils/slugify');

exports.createBook = async (req, res, next) => {
  try {
    const { title, description, year, is_published } = req.body;
    const slug = generateSlug(title);
    const book = await Book.create({
      title,
      description,
      slug,
      year,
      is_published,
    });
    res.status(201).json({
      status: 'success',
      message: 'Book created successfully',
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllBooks = async (req, res, next) => {
  try {
    const { is_published, year } = req.query;
    const where = {};
    if (is_published !== undefined) {
      where.is_published = is_published === 'true';
    }
    const order = [];
    if (year === 'asc' || year === 'desc') {
      order.push(['year', year.toUpperCase()]);
    }
    const books = await Book.findAll({ where, order });
    res.json({
      status: 'success',
      message: 'Books retrieved successfully',
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({
        status: 'error',
        message: 'Book not found',
      });
    }
    res.json({
      status: 'success',
      message: 'Book retrieved successfully',
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ status: 'error', message: 'Book not found' });
    }
    const { title, description, year, is_published } = req.body;
    // generate slug baru jika title berubah
    let slug = book.slug;
    if (title !== book.title) {
      slug = generateSlug(title);
    }
    await book.update({ title, description, slug, year, is_published });
    res.json({
      status: 'success',
      message: 'Book updated successfully',
      data: book,
    });
  } catch (error) {
    next(error); // pastikan error handler mengirim response
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({
        status: 'error',
        message: 'Book not found',
      });
    }
    await book.destroy();
    res.json({
      status: 'success',
      message: 'Book deleted successfully',
      data: null,
    });
  } catch (error) {
    next(error);
  }
};