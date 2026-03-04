import React, { useState } from 'react';
import { BookOpen, User, Calendar, RotateCcw } from 'lucide-react';

const TransactionManager = () => {
    const [activeTab, setActiveTab] = useState('active');

    const transactions = [
        { id: 1, student: "Dr. Akriba Ahmed", book: "Gray's Anatomy", issueDate: "2026-03-01", dueDate: "2026-03-15", status: "issued" },
        { id: 2, student: "Rahul Sarma", book: "Medical Physiology", issueDate: "2026-02-20", dueDate: "2026-03-06", status: "overdue" },
    ];

    return (
        <div className="main-content">
            <header style={{ marginBottom: '30px' }}>
                <h1>Circulation Management</h1>
                <p>Issue new books or manage existing returns and fines.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
                {/* Issue Book Form */}
                <div className="card">
                    <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
                        <BookOpen size={20} style={{ marginRight: '10px', color: 'var(--navy-primary)' }} /> Issue New Book
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Student Roll Number</label>
                            <input type="text" placeholder="Enter Roll Number..." style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Book ISBN</label>
                            <input type="text" placeholder="Enter ISBN..." style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Due Date</label>
                            <input type="date" style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                        </div>
                        <button className="btn btn-primary" style={{ marginTop: '10px' }}>Issue Book</button>
                    </div>
                </div>

                {/* Quick Stats / Info */}
                <div className="card" style={{ background: 'var(--navy-dark)', color: 'white' }}>
                    <h3 style={{ marginBottom: '15px', color: 'var(--white)' }}>Policy Overview</h3>
                    <ul style={{ listStyle: 'none', fontSize: '0.9rem' }}>
                        <li style={{ marginBottom: '10px' }}>• Max 3 books per student.</li>
                        <li style={{ marginBottom: '10px' }}>• Standard issue period: 14 days.</li>
                        <li style={{ marginBottom: '10px' }}>• Overdue fine: ₹5 per day.</li>
                        <li style={{ marginBottom: '10px' }}>• Renewal limit: 1 time per issue.</li>
                    </ul>
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', borderBottom: '1px solid var(--light-gray)' }}>
                    <button
                        onClick={() => setActiveTab('active')}
                        style={{ padding: '10px', background: 'none', border: 'none', borderBottom: activeTab === 'active' ? '2px solid var(--navy-primary)' : 'none', cursor: 'pointer', fontWeight: activeTab === 'active' ? 'bold' : 'normal' }}
                    >
                        Active Issues
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        style={{ padding: '10px', background: 'none', border: 'none', borderBottom: activeTab === 'history' ? '2px solid var(--navy-primary)' : 'none', cursor: 'pointer', fontWeight: activeTab === 'history' ? 'bold' : 'normal' }}
                    >
                        Past History
                    </button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--light-gray)' }}>
                            <th style={{ padding: '12px' }}>Student</th>
                            <th style={{ padding: '12px' }}>Book</th>
                            <th style={{ padding: '12px' }}>Due Date</th>
                            <th style={{ padding: '12px' }}>Status</th>
                            <th style={{ padding: '12px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(t => (
                            <tr key={t.id} style={{ borderBottom: '1px solid var(--light-gray)' }}>
                                <td style={{ padding: '12px' }}>{t.student}</td>
                                <td style={{ padding: '12px' }}>{t.book}</td>
                                <td style={{ padding: '12px' }}>{t.dueDate}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{ color: t.status === 'overdue' ? '#dc3545' : '#28a745', fontWeight: 'bold' }}>{t.status.toUpperCase()}</span>
                                </td>
                                <td style={{ padding: '12px' }}>
                                    <button className="btn" style={{ padding: '5px 10px', fontSize: '0.8rem', background: '#0056b3', color: 'white', display: 'flex', alignItems: 'center' }}>
                                        <RotateCcw size={14} style={{ marginRight: '5px' }} /> Return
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

export default TransactionManager;
