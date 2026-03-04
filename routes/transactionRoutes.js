const express = require('express');
const router = express.Router();
const { issueBook, returnBook, exportTransactionsCSV } = require('../controllers/transactionController');
const { auth, admin } = require('../middleware/authMiddleware');
const { transactionValidation } = require('../middleware/validationMiddleware');

router.post('/issue', auth, admin, transactionValidation, issueBook);
router.post('/return/:id', auth, admin, returnBook);
router.get('/export', auth, admin, exportTransactionsCSV);

module.exports = router;
