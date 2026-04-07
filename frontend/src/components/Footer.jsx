import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      padding: '60px 0', 
      textAlign: 'center', 
      background: 'white', 
      borderTop: '1px solid #F1F5F9' 
    }}>
      <div className="container">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px', color: '#0F172A' }}>CampusEats</h3>
        <p style={{ color: '#94A3B8', fontSize: '0.85rem', maxWidth: '400px', margin: '0 auto 24px', padding: '0 20px' }}>
          Providing high-quality campus nutrition since 2026. Certified by university alumni.
        </p>
        
        {/* Credits Section */}
        <div style={{ marginTop: '32px', padding: '24px 0', borderTop: '1px solid #F8FAFC' }}>
          <p style={{ 
            fontSize: '0.75rem', 
            color: '#94A3B8', 
            letterSpacing: '1px', 
            textTransform: 'uppercase',
            fontWeight: 800,
            marginBottom: '4px'
          }}>
            Designed & Developed by
          </p>
          <p style={{ 
            fontSize: '1.1rem', 
            color: '#FF6B35', 
            fontWeight: 900,
            fontFamily: 'var(--font-display)'
          }}>
            Sameera (24501A05L3)
          </p>
        </div>
        
        <p style={{ color: '#E2E8F0', fontSize: '0.75rem', marginTop: '24px' }}>
          &copy; 2026 CampusEats. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
