const Book = require('../models/bookModel');

// @desc Get all books
// @route GET /api/books
exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find({});
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Add a book (Admins only)
// @route POST /api/books
exports.addBook = async (req, res) => {
    const { title, author, isbn, category, totalCopies, location } = req.body;

    try {
        const bookExists = await Book.findOne({ isbn });
        if (bookExists) return res.status(400).json({ message: 'Book already exists' });

        const book = await Book.create({
            title, author, isbn, category, totalCopies, availableCopies: totalCopies, location
        });

        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
