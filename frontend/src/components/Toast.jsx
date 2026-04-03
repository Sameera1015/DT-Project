import React, { useEffect, useState } from 'react';

const Toast = ({ message, type, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 400); // Wait for fade-out animation
  };

  const getStyles = () => {
    switch (type) {
      case 'success': return { bg: '#10B981', icon: '✅' };
      case 'error': return { bg: '#EF4444', icon: '❌' };
      case 'info': return { bg: '#FF6B35', icon: 'ℹ️' };
      default: return { bg: '#FF6B35', icon: 'ℹ️' };
    }
  };

  const { bg, icon } = getStyles();

  return (
    <div style={{
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      zIndex: 9999,
      minWidth: '320px',
      maxWidth: '400px',
      background: bg,
      color: 'white',
      borderRadius: '16px',
      padding: '16px 20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      overflow: 'hidden',
      animation: isClosing ? 'fadeOut 0.4s ease forwards' : 'slideInRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      fontFamily: 'var(--font-body)',
      fontWeight: '600',
      fontSize: '0.9rem'
    }}>
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(20px); opacity: 0; }
        }
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
      
      <span style={{ fontSize: '1.2rem' }}>{icon}</span>
      <span style={{ flex: 1 }}>{message}</span>
      <button onClick={handleClose} style={{ background: 'none', color: 'white', opacity: 0.7, fontSize: '1.2rem', padding: '4px' }}>✕</button>

      {/* Progress Bar */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        height: '4px',
        background: 'rgba(255,255,255,0.4)',
        animation: 'progress 5s linear forwards'
      }} />
    </div>
  );
};

export default Toast;
