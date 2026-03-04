import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, History, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
    const isDevelopment = import.meta.env.MODE === 'development';

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { name: 'Books', icon: <BookOpen size={20} />, path: '/books' },
        { name: 'Students', icon: <Users size={20} />, path: '/students' },
        { name: 'Transactions', icon: <History size={20} />, path: '/transactions' },
        { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
    ];

    return (
        <div className="navigation-sidebar" style={{ position: 'relative' }}>
            {isDevelopment && (
                <div style={{
                    background: 'var(--accent-gold)',
                    color: 'var(--navy-dark)',
                    fontSize: '0.6rem',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    padding: '4px',
                    width: '100%',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    zIndex: 100
                }}>
                    TEST MODE - DEVELOPMENT
                </div>
            )}

            <div style={{ marginBottom: '40px', marginTop: isDevelopment ? '30px' : '0px' }}>
                <h2 style={{ color: 'var(--white)', fontSize: '1.5rem' }}>AMCH Library</h2>
                <p style={{ color: 'var(--accent-gold)', fontSize: '0.8rem' }}>Assam Medical College</p>
            </div>

            <nav>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            padding: '12px 15px',
                            marginBottom: '10px',
                            borderRadius: '6px',
                            color: 'var(--white)',
                            background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                            transition: 'all 0.3s ease',
                        })}
                    >
                        <span style={{ marginRight: '15px' }}>{item.icon}</span>
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div style={{ position: 'absolute', bottom: '30px', left: '25px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <LogOut size={20} style={{ marginRight: '15px' }} />
                <span>Logout</span>
            </div>
        </div>
    );
};

export default Sidebar;
