const Transaction = require('../models/transactionModel');
const Book = require('../models/bookModel');
const User = require('../models/userModel');
const sendEmail = require('../utils/emailService');
const logger = require('../utils/logger');
const { Parser } = require('json2csv');

// @desc Issue a book
// @route POST /api/transactions/issue
exports.issueBook = async (req, res) => {
    const { bookId, studentId, dueDate } = req.body;

    try {
        const book = await Book.findById(bookId);
        if (!book || book.availableCopies <= 0) {
            return res.status(400).json({ message: 'Book not available or out of stock' });
        }

        // Prevent double issuance of the same book to the same student
        const activeTransaction = await Transaction.findOne({
            book: bookId,
            student: studentId,
            status: 'issued'
        });

        if (activeTransaction) {
            return res.status(400).json({ message: 'This student already has an active issue for this book' });
        }

        const transaction = await Transaction.create({
            book: bookId,
            student: studentId,
            dueDate: new Date(dueDate)
        });

        // Update book copies
        book.availableCopies -= 1;
        await book.save();

        logger.info(`Book issued: ${book.title} to student ID ${studentId}`);

        // Send Notification Email
        const student = await User.findById(studentId);
        if (student && student.email) {
            sendEmail({
                email: student.email,
                subject: 'Book Issued - AMCH Library',
                message: `Dear ${student.name}, the book "${book.title}" has been issued to you. Due date: ${new Date(dueDate).toDateString()}.`
            }).catch(err => logger.error(`Email failed for issue: ${err.message}`));
        }

        res.status(201).json(transaction);
    } catch (error) {
        logger.error(`Issue transaction failed: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

// @desc Return a book
// @route POST /api/transactions/return/:id
exports.returnBook = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction || transaction.status === 'returned') {
            return res.status(400).json({ message: 'Invalid or already completed transaction' });
        }

        transaction.returnDate = new Date();
        transaction.status = 'returned';

        // Calculate fine: 5 rupees per day overdue
        const diff = transaction.returnDate - transaction.dueDate;
        if (diff > 0) {
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            transaction.fineAmount = days * 5;
        }

        await transaction.save();

        // Update book copies
        const book = await Book.findById(transaction.book);
        if (book) {
            book.availableCopies += 1;
            await book.save();
            logger.info(`Book returned: ${book.title} by student ID ${transaction.student}`);
        }

        res.json(transaction);
    } catch (error) {
        logger.error(`Return transaction failed: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};

// @desc Export all transactions as CSV
// @route GET /api/transactions/export/csv
exports.exportTransactionsCSV = async (req, res) => {
    try {
        const transactions = await Transaction.find().populate('book student');
        const fields = [
            { label: 'Book', value: 'book.title' },
            { label: 'Student', value: 'student.name' },
            { label: 'Issue Date', value: 'issueDate' },
            { label: 'Due Date', value: 'dueDate' },
            { label: 'Return Date', value: 'returnDate' },
            { label: 'Status', value: 'status' },
            { label: 'Fine', value: 'fineAmount' }
        ];
        const json2csv = new Parser({ fields });
        const csv = json2csv.parse(transactions);

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=amch_transactions.csv');
        res.status(200).send(csv);
    } catch (error) {
        logger.error(`CSV Export failed: ${error.message}`);
        res.status(500).json({ message: error.message });
    }
};
