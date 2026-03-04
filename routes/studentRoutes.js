const express = require('express');
const router = express.Router();
const { getStudents, importStudents, exportStudentsJSON, deleteStudent } = require('../controllers/studentController');
const { auth, admin } = require('../middleware/authMiddleware');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.get('/', auth, admin, getStudents);
router.get('/export', auth, admin, exportStudentsJSON);
router.post('/import', auth, admin, upload.single('file'), importStudents);
router.delete('/:id', auth, admin, deleteStudent);

module.exports = router;
