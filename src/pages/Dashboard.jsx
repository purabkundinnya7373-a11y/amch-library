import React from 'react';
import { BookOpen, Users, History, LayoutDashboard } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => {
    return (
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
                <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{title}</h3>
                <p style={{ fontSize: '2rem', marginTop: '5px' }}>{value}</p>
            </div>
            <div style={{ color: color, background: `${color}22`, padding: '15px', borderRadius: '50%' }}>
                {icon}
            </div>
        </div>
    );
};

const Dashboard = () => {
    return (
        <div className="main-content">
            <header style={{ marginBottom: '40px' }}>
                <h1>Library Analytics</h1>
                <p>Welcome to the AMCH Library Management Dashboard.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                <StatCard title="Total Books" value="1,245" color="#003366" icon={<BookOpen />} />
                <StatCard title="Issued Books" value="156" color="#28a745" icon={<History />} />
                <StatCard title="Students Registered" value="842" color="#0056b3" icon={<Users />} />
                <StatCard title="Overdue Items" value="12" color="#dc3545" icon={<LayoutDashboard />} />
            </div>

            <div className="card">
                <h3>Recent Transactions</h3>
                <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--light-gray)' }}>
                            <th style={{ padding: '12px' }}>Student</th>
                            <th style={{ padding: '12px' }}>Book</th>
                            <th style={{ padding: '12px' }}>Date</th>
                            <th style={{ padding: '12px' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid var(--light-gray)' }}>
                            <td style={{ padding: '12px' }}>Dr. Akriba Ahmed</td>
                            <td style={{ padding: '12px' }}>Gray's Anatomy</td>
                            <td style={{ padding: '12px' }}>Mar 04, 2026</td>
                            <td style={{ padding: '12px' }}><span style={{ color: '#28a745' }}>Active</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
