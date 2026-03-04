const express = require('express');
const router = express.Router();
const { getBooks, addBook } = require('../controllers/bookController');
const { auth, admin } = require('../middleware/authMiddleware');
const { bookValidation } = require('../middleware/validationMiddleware');

router.get('/', getBooks);
router.post('/', auth, admin, bookValidation, addBook);

module.exports = router;
