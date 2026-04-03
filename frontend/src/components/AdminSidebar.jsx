import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: '📊' },
    { name: 'Logistic Orders', path: '/admin/orders', icon: '📋' },
    { name: 'Inventory Menu', path: '/admin/menu', icon: '🍔' }
  ];

  return (
    <div style={{
      width: '260px',
      height: '100vh',
      background: '#0F172A',
      position: 'fixed',
      left: 0,
      top: 0,
      color: 'white',
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 1000,
      boxShadow: '10px 0 40px rgba(0,0,0,0.1)'
    }}>
      <div style={{ padding: '0 0 50px 0' }}>
        <h2 style={{ 
            color: 'white', 
            fontSize: '1.6rem', 
            fontWeight: 800, 
            fontFamily: 'var(--font-display)',
            letterSpacing: '-1px'
        }}>
          Campus<span style={{ color: '#FF6B35' }}>Admin</span>
        </h2>
      </div>

      <nav style={{ flex: 1 }}>
        {menuItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.name} 
              to={item.path} 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '16px 20px',
                borderRadius: '16px',
                color: isActive ? 'white' : '#94A3B8',
                background: isActive ? '#FF6B35' : 'transparent',
                marginBottom: '12px',
                fontSize: '0.88rem',
                fontWeight: 700,
                letterSpacing: '0.3px',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: isActive ? '0 10px 20px rgba(255,107,53,0.3)' : 'none'
              }}
            >
              <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <button 
        onClick={handleLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '16px 20px',
          borderRadius: '16px',
          color: '#EF4444',
          background: 'rgba(239, 68, 68, 0.12)',
          fontWeight: 800,
          border: 'none',
          cursor: 'pointer',
          marginTop: 'auto',
          fontSize: '0.88rem',
          transition: '0.3s'
        }}
      >
        <span>🚪</span>
        Relinquish Control
      </button>
    </div>
  );
};

export default AdminSidebar;
