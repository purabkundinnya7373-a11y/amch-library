const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { studentValidation, loginValidation } = require('../middleware/validationMiddleware');

router.post('/register', studentValidation, registerUser);
router.post('/login', loginValidation, loginUser);

module.exports = router;
