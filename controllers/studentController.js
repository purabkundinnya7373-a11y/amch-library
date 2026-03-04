// @desc Export all students as JSON
// @route GET /api/students/export/json
exports.exportStudentsJSON = async (req, res) => {
    try {
        const students = await User.find({ role: 'student' });
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename=amch_students_backup.json');
        res.send(JSON.stringify(students, null, 2));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const ExcelJS = require('exceljs');

// @desc Bulk import students from Excel
// @route POST /api/students/import
exports.importStudents = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(req.file.path);
        const worksheet = workbook.worksheets[0];

        const students = [];
        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber > 1) { // Skip header
                students.push({
                    name: row.getCell(1).value,
                    email: row.getCell(2).value,
                    password: 'amch_default_pass', // Default password
                    role: 'student',
                    studentDetails: {
                        rollNumber: row.getCell(3).value,
                        batch: row.getCell(4).value,
                        department: row.getCell(5).value
                    }
                });
            }
        });

        // Bulk insert (using individual creation to trigger password hashing)
        for (let student of students) {
            await User.create(student);
        }

        res.status(201).json({ message: `Successfully imported ${students.length} students` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get all students
// @route GET /api/students
exports.getStudents = async (req, res) => {
    try {
        const students = await User.find({ role: 'student' });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
