const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    }
    return res.status(400).json({ errors: errors.array() });
};

const bookValidation = [
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('author').notEmpty().withMessage('Author is required').trim(),
    body('isbn').notEmpty().withMessage('ISBN is required').trim(),
    body('category').notEmpty().withMessage('Category is required').trim(),
    body('totalCopies').isInt({ min: 1 }).withMessage('Total copies must be at least 1'),
    validate
];

const studentValidation = [
    body('name').notEmpty().withMessage('Name is required').trim(),
    body('email').isEmail().withMessage('Invalid email format').normalizeEmail(),
    body('studentDetails.rollNumber').notEmpty().withMessage('Roll number is required').trim(),
    body('studentDetails.batch').notEmpty().withMessage('Batch is required'),
    body('studentDetails.department').notEmpty().withMessage('Department is required'),
    validate
];

const transactionValidation = [
    body('bookId').isMongoId().withMessage('Invalid Book ID'),
    body('studentId').isMongoId().withMessage('Invalid Student ID'),
    body('dueDate').isISO8601().withMessage('Invalid due date').toDate(),
    validate
];

const loginValidation = [
    body('email').isEmail().withMessage('Invalid email format').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
    validate
];

module.exports = {
    bookValidation,
    studentValidation,
    transactionValidation,
    loginValidation
};
