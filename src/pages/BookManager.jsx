import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';

const BookManager = () => {
    const [showAddModal, setShowAddModal] = useState(false);

    // Mock data for initial UI
    const books = [
        { id: 1, title: "Gray's Anatomy", author: "Henry Gray", isbn: "978-0-443-06938-2", category: "Anatomy", available: 5 },
        { id: 2, title: "Guyton and Hall Textbook of Medical Physiology", author: "John E. Hall", isbn: "978-1-455-77005-2", category: "Physiology", available: 3 },
    ];

    return (
        <div className="main-content">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1>Book Management</h1>
                    <p>Maintain the AMCH library book inventory.</p>
                </div>
                <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center' }} onClick={() => setShowAddModal(true)}>
                    <Plus size={18} style={{ marginRight: '8px' }} /> Add New Book
                </button>
            </header>

            <div className="card" style={{ marginBottom: '20px', display: 'flex', gap: '15px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search by Title, ISBN, or Author..."
                        style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                    />
                </div>
                <button className="btn" style={{ border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center' }}>
                    <Filter size={18} style={{ marginRight: '8px' }} /> Filter
                </button>
            </div>

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--light-gray)' }}>
                            <th style={{ padding: '12px' }}>Book Title</th>
                            <th style={{ padding: '12px' }}>Author</th>
                            <th style={{ padding: '12px' }}>Category</th>
                            <th style={{ padding: '12px' }}>ISBN</th>
                            <th style={{ padding: '12px' }}>Available</th>
                            <th style={{ padding: '12px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map(book => (
                            <tr key={book.id} style={{ borderBottom: '1px solid var(--light-gray)' }}>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{book.title}</td>
                                <td style={{ padding: '12px' }}>{book.author}</td>
                                <td style={{ padding: '12px' }}>{book.category}</td>
                                <td style={{ padding: '12px' }}>{book.isbn}</td>
                                <td style={{ padding: '12px' }}>{book.available}</td>
                                <td style={{ padding: '12px' }}>
                                    <button style={{ color: 'var(--navy-light)', background: 'none', border: 'none', marginRight: '10px', cursor: 'pointer' }}>Edit</button>
                                    <button
                                        onClick={() => {
                                            if (window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
                                                console.log('Delete book', book.id);
                                            }
                                        }}
                                        style={{ color: '#dc3545', background: 'none', border: 'none', cursor: 'pointer' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookManager;
