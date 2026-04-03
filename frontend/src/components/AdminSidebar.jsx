import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: '📊' },
    { name: 'Logistic Orders', path: '/admin/orders', icon: '📋' },
    { name: 'Inventory Menu', path: '/admin/menu', icon: '🍔' }
  ];

  const sidebarStyle = {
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
    zIndex: 1100,
    boxShadow: '10px 0 40px rgba(0,0,0,0.1)',
    transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  };

  return (
    <>
      {/* Mobile Header */}
      <div style={{
          display: 'none',
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: '64px',
          background: '#0F172A',
          zIndex: 1001,
          padding: '0 20px',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }} className="admin-mobile-header">
         <h2 style={{ color: 'white', fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Campus<span style={{ color: '#FF6B35' }}>Admin</span></h2>
         <button 
            onClick={() => setIsOpen(!isOpen)}
            style={{ background: 'none', color: 'white', fontSize: '1.5rem', border: 'none', padding: '8px' }}
         >
            {isOpen ? '✕' : '☰'}
         </button>
      </div>

      {/* Overlay */}
      {isOpen && (
          <div 
            onClick={() => setIsOpen(false)}
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.5)',
                zIndex: 1050,
                backdropFilter: 'blur(4px)'
            }} 
          />
      )}

      <div style={{
        ...sidebarStyle,
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
      }} className="admin-sidebar-container">
        <div style={{ padding: '0 0 50px 0' }} className="admin-sidebar-logo">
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
                onClick={() => setIsOpen(false)}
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

      <style>{`
        @media (min-width: 1025px) {
            .admin-sidebar-container { transform: translateX(0) !important; }
            .admin-mobile-header { display: none !important; }
        }
        @media (max-width: 1024px) {
            .admin-mobile-header { display: flex !important; }
            .admin-sidebar-logo { display: none !important; }
            .admin-sidebar-container { top: 64px !important; height: calc(100vh - 64px) !important; width: 100% !important; max-width: 280px !important; padding: 24px !important; }
        }
      `}</style>
    </>
  );
};

export default AdminSidebar;
