import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Menu', path: '/menu' },
    { name: 'Track', path: '/my-orders' },
    { name: 'Design Thinking', path: '/design-thinking' },
    { name: 'Feedback', path: '/feedback' },
    { name: 'Cart', path: '/cart', count: cartCount }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      background: isScrolled || isMobileMenuOpen ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
      backdropFilter: isScrolled || isMobileMenuOpen ? 'blur(16px)' : 'none',
      height: '72px',
      display: 'flex',
      alignItems: 'center',
      zIndex: 1000,
      borderBottom: isScrolled || isMobileMenuOpen ? '1.5px solid rgba(241, 245, 249, 0.8)' : 'none',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ 
            fontSize: 'clamp(1.2rem, 4vw, 1.6rem)', 
            fontWeight: 800, 
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #FF6B35, #FFD166)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        }}>
          CampusEats 🍟
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '32px', alignItems: 'center' }} className="desktop-menu">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path}
              style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                color: isActive(link.path) ? '#FF6B35' : '#64748B',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 0'
              }}
            >
              {link.name}
              {link.count > 0 && (
                <span style={{ 
                    background: '#FF6B35', 
                    color: 'white', 
                    fontSize: '10px', 
                    padding: '2px 6px', 
                    borderRadius: '50px',
                    boxShadow: '0 2px 8px rgba(255,107,53,0.3)'
                }}>{link.count}</span>
              )}
              {isActive(link.path) && (
                <span style={{ 
                    position: 'absolute', 
                    bottom: '-2px', 
                    left: 0, width: '100%', 
                    height: '2px', 
                    background: '#FF6B35', 
                    borderRadius: '2px' 
                }} />
              )}
            </Link>
          ))}
          <button 
            onClick={handleLogout}
            style={{ 
                background: 'rgba(239, 68, 68, 0.08)', 
                color: '#EF4444', 
                padding: '8px 20px', 
                borderRadius: '12px', 
                fontWeight: 800,
                fontSize: '0.85rem'
            }}
          >Logout</button>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            padding: '12px',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            minHeight: '48px',
            minWidth: '48px'
          }}
          className="mobile-toggle"
          aria-label="Toggle Menu"
        >
          <div style={{
            width: '24px',
            height: '2px',
            background: '#0F172A',
            marginBottom: '6px',
            borderRadius: '2px',
            transition: '0.3s',
            transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none'
          }} />
          <div style={{
            width: '24px',
            height: '2px',
            background: '#0F172A',
            marginBottom: '6px',
            borderRadius: '2px',
            opacity: isMobileMenuOpen ? 0 : 1,
            transition: '0.3s'
          }} />
          <div style={{
            width: '24px',
            height: '2px',
            background: '#0F172A',
            borderRadius: '2px',
            transition: '0.3s',
            transform: isMobileMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none'
          }} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        style={{
          position: 'fixed',
          top: '72px', left: 0, width: '100%',
          height: 'calc(100vh - 72px)',
          background: 'white',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 999,
          transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '-10px 0 30px rgba(0,0,0,0.05)'
        }}
      >
        {navLinks.map((link, idx) => (
          <Link 
            key={link.path} 
            to={link.path}
            style={{
              fontSize: '1.2rem',
              fontWeight: 800,
              color: isActive(link.path) ? '#FF6B35' : '#0F172A',
              padding: '20px',
              background: isActive(link.path) ? 'var(--primary-light)' : '#F8FAFC',
              borderRadius: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.2s ease',
              animation: isMobileMenuOpen ? `fadeIn 0.4s ease forwards ${idx * 0.1}s` : 'none',
              opacity: 0
            }}
          >
            {link.name}
            {link.count > 0 && (
              <span style={{ 
                  background: '#FF6B35', 
                  color: 'white', 
                  fontSize: '12px', 
                  padding: '4px 12px', 
                  borderRadius: '50px'
              }}>{link.count}</span>
            )}
          </Link>
        ))}
        <button 
          onClick={handleLogout}
          style={{ 
              marginTop: 'auto',
              background: '#EF4444', 
              color: 'white', 
              padding: '20px', 
              borderRadius: '20px', 
              fontWeight: 800,
              fontSize: '1.1rem',
              width: '100%',
              boxShadow: '0 8px 24px rgba(239,68,68,0.2)',
              minHeight: '60px'
          }}
        >Logout Account</button>
      </div>

      <style>{`
        @media (min-width: 769px) {
            .desktop-menu { display: flex !important; }
        }
        @media (max-width: 768px) {
            .mobile-toggle { display: flex !important; flex-direction: column; justify-content: center; align-items: center; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
