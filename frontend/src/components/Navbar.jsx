import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setBounce(true);
      const timer = setTimeout(() => setBounce(false), 400);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'My Orders', path: '/my-orders' }
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '64px',
        background: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(10px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        padding: '0 40px',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.2)',
        boxShadow: scrolled ? '0 10px 20px rgba(0,0,0,0.04)' : 'none',
        transition: 'all 0.4s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '50px', width: '100%', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link to="/" style={{ 
            fontSize: '1.5rem', 
            fontWeight: 800, 
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #FF6B35, #FFD166)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-1px'
          }}>
            CampusEats
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="desktop-nav">
            {navLinks.map(link => (
              <Link 
                key={link.name} 
                to={link.path} 
                style={{ 
                  fontWeight: 600, 
                  fontSize: '0.85rem', 
                  color: location.pathname === link.path ? '#FF6B35' : '#0F172A',
                  position: 'relative',
                  padding: '8px 0',
                  transition: '0.3s'
                }}
              >
                {link.name}
                {location.pathname === link.path && (
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: '#FF6B35',
                    borderRadius: '2px'
                  }} />
                )}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Cart Icon */}
            <Link 
              to="/cart" 
              className={bounce ? 'cart-bounce' : ''}
              style={{ position: 'relative', padding: '8px' }}
            >
              <span style={{ fontSize: '1.4rem' }}>🛒</span>
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: '#FF6B35',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 800,
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(255,107,53,0.3)',
                  border: '2px solid white'
                }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile Avatar */}
            <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #FF6B35, #FFD166)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '0.8rem',
                    boxShadow: '0 4px 10px rgba(255,107,53,0.2)',
                    border: '2px solid rgba(255,255,255,0.8)'
                }}>
                    {initials}
                </div>
            </div>

            {/* Logout Mobile/Drawer Link Placeholder */}
            <button 
              onClick={() => { logout(); navigate('/login'); }}
              style={{ background: 'none', color: '#94A3B8', fontSize: '0.8rem', fontWeight: 600 }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <style>{`
        @keyframes cartBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.35); }
        }
        .cart-bounce { animation: cartBounce 0.4s ease; }
        
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
