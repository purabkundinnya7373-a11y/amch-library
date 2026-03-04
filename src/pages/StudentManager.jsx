import React from 'react';
import { UserPlus, Download } from 'lucide-react';

const StudentManager = () => {
    const students = [
        { id: 1, name: "Dr. Akriba Ahmed", roll: "AMCH-2023-045", batch: "2023", dept: "Cardiology", books: 2 },
        { id: 2, name: "Rahul Sarma", roll: "AMCH-2024-012", batch: "2024", dept: "Pediatrics", books: 1 },
    ];

    return (
        <div className="main-content">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1>Student Records</h1>
                    <p>Manage medical student library profiles and memberships.</p>
                </div>
                <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center' }}>
                    <UserPlus size={18} style={{ marginRight: '8px' }} /> Register Student
                </button>
            </header>

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--light-gray)' }}>
                            <th style={{ padding: '12px' }}>Name</th>
                            <th style={{ padding: '12px' }}>Roll Number</th>
                            <th style={{ padding: '12px' }}>Batch</th>
                            <th style={{ padding: '12px' }}>Department</th>
                            <th style={{ padding: '12px' }}>Books Issued</th>
                            <th style={{ padding: '12px' }}>ID Card</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(student => (
                            <tr key={student.id} style={{ borderBottom: '1px solid var(--light-gray)' }}>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{student.name}</td>
                                <td style={{ padding: '12px' }}>{student.roll}</td>
                                <td style={{ padding: '12px' }}>{student.batch}</td>
                                <td style={{ padding: '12px' }}>{student.dept}</td>
                                <td style={{ padding: '12px' }}>{student.books}</td>
                                <td style={{ padding: '12px', display: 'flex', gap: '10px' }}>
                                    <button className="btn" style={{ padding: '5px 10px', fontSize: '0.8rem', background: 'var(--navy-dark)', color: 'white', display: 'flex', alignItems: 'center' }}>
                                        <Download size={14} style={{ marginRight: '5px' }} /> PDF ID
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (window.confirm('Are you sure you want to delete this student record? This will check for active issues first.')) {
                                                console.log('Delete student', student.id);
                                            }
                                        }}
                                        style={{ color: '#dc3545', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem' }}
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

export default StudentManager;
