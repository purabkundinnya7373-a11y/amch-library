const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/userModel');
const Book = require('../models/bookModel');
const Transaction = require('../models/transactionModel');
const path = require('path');

dotenv.config({ path: path.resolve(process.cwd(), '.env.development') });

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB for seeding...');

        // Clear existing data
        await User.deleteMany({ role: 'student' });
        await Book.deleteMany({});
        await Transaction.deleteMany({});

        // Create 50 Books
        const books = [];
        for (let i = 1; i <= 50; i++) {
            books.push({
                title: `Medical Volume ${i}`,
                author: `Author ${i}`,
                isbn: `ISBN-900${i}`,
                category: i % 2 === 0 ? 'Anatomy' : 'Physiology',
                totalCopies: 5,
                availableCopies: 5,
                location: `Shelf ${String.fromCharCode(65 + (i % 5))}-${i}`
            });
        }
        await Book.insertMany(books);
        console.log('50 Books seeded.');

        // Create 20 Students
        const students = [];
        for (let i = 1; i <= 20; i++) {
            students.push({
                name: `Student ${i}`,
                email: `student${i}@amch.ac.in`,
                password: 'password123',
                role: 'student',
                studentDetails: {
                    rollNumber: `AMCH-2026-${i.toString().padStart(3, '0')}`,
                    batch: '2026',
                    department: i % 2 === 0 ? 'Anatomy' : 'Physiology'
                }
            });
        }

        // Using individual create for password hashing
        for (let s of students) {
            await User.create(s);
        }
        console.log('20 Students seeded.');

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedData();
