import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import FoodCard from '../../components/FoodCard';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { API_BASE } from '../../api/config';

const Home = () => {
  const { user } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(`${API_BASE}/menu`);
        const data = await response.json();
        if (response.ok) {
          setMenuItems(data);
        }
      } catch (err) {
        console.error('Inventory Fetch Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  // Pick specific items for featured section (Safe handling if item IDs are strings or shifted)
  const featured = menuItems.slice(0, 4);

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh', background: '#FAFAF8' }}>
      <Navbar />
      
      <div className="container" style={{ padding: '0 20px' }}>
        <header style={{ 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            textAlign: 'center',
            gap: '40px',
            padding: '60px 0',
            marginBottom: '40px'
        }} className="home-hero">
          <div style={{ maxWidth: '700px' }} className="hero-content">
            <h2 style={{ fontSize: 'clamp(1rem, 4vw, 1.4rem)', color: '#FF6B35', marginBottom: '16px', fontWeight: '700' }}>Welcome back! 🚀</h2>
            <h1 style={{ 
                fontSize: 'clamp(2.5rem, 10vw, 4.8rem)', 
                lineHeight: '1.05', 
                marginBottom: '24px', 
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-2px'
            }}>
              Authentic <span style={{ color: '#FF6B35', borderBottom: '6px solid rgba(255,107,53,0.1)' }}>Campus Bites</span> Delivered.
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 4vw, 1.25rem)', color: '#64748B', marginBottom: '40px', lineHeight: 1.6, maxWidth: '540px', margin: '0 auto 40px' }}>
              From crispy Dosas to hot Biryanis, get your favorite canteen meals delivered straight to your dorm in 15-20 minutes.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/menu" className="btn-primary" style={{ padding: '1rem 2.5rem', borderRadius: '14px', boxShadow: '0 12px 30px rgba(255,107,53,0.3)', width: '100%', maxWidth: '240px' }}>Explore Menu</Link>
              <Link to="/my-orders" style={{ 
                background: 'white', 
                padding: '1rem 2.5rem', 
                borderRadius: '14px', 
                fontWeight: '700', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                color: '#0F172A',
                border: '1px solid #F1F5F9',
                transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                width: '100%', maxWidth: '240px'
              }} className="btn-track">
                Track Orders
              </Link>
            </div>
          </div>
          <div style={{ width: '100%', maxWidth: '600px', position: 'relative' }} className="hero-image-container">
            <div className="fade-in" style={{ 
                width: '100%', 
                aspectRatio: '4/3',
                height: 'auto', 
                borderRadius: '32px', 
                background: 'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 30px 100px rgba(0,0,0,0.12)',
                position: 'relative',
                zIndex: 2
            }} />
          </div>
        </header>

        {/* Featured Section */}
        <section style={{ padding: '40px 0 80px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 6vw, 2.5rem)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Recommended 🍱</h2>
            <Link to="/menu" style={{ 
                color: '#FF6B35', 
                fontWeight: '700', 
                fontSize: '0.9rem',
                borderBottom: '2px solid rgba(255,107,53,0.2)',
                paddingBottom: '4px'
            }}>Full Menu Explorer →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {loading ? (
                [...Array(4)].map((_, i) => (
                    <div key={i} className="img-loading" style={{ width: '100%', height: '350px', borderRadius: '20px' }}></div>
                ))
            ) : (
                featured.map(item => (
                    <FoodCard key={item.id} food={item} />
                ))
            )}
          </div>
        </section>

        {/* Promo Section */}
        <div style={{ 
            background: '#0F172A', 
            padding: '60px 24px', 
            borderRadius: '32px', 
            marginBottom: '80px', 
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(15,23,42,0.2)'
        }} className="home-promo">
           <h2 style={{ fontSize: 'clamp(2rem, 8vw, 3.5rem)', marginBottom: '16px', color: 'white', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
             Campus <span style={{ color: '#FF6B35' }}>Deals</span>
           </h2>
           <p style={{ 
               fontSize: 'clamp(1.1rem, 4vw, 1.4rem)', 
               opacity: 0.8, 
               marginBottom: '32px', 
               fontWeight: 300,
               maxWidth: '500px',
               margin: '0 auto 32px'
           }}>Redeem <b style={{ color: '#FF6B35', fontFamily: 'monospace' }}>CAMPUS10</b> for a 10% discount!</p>
           <Link to="/menu" className="btn-primary" style={{ padding: '1rem 3rem', borderRadius: '16px', fontSize: '1rem', display: 'inline-block' }}>Order Now</Link>
        </div>
      </div>

      <footer style={{ padding: '60px 0', textAlign: 'center', background: 'white', borderTop: '1px solid #F1F5F9' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px', color: '#0F172A' }}>CampusEats</h3>
        <p style={{ color: '#94A3B8', fontSize: '0.85rem', maxWidth: '400px', margin: '0 auto 24px', padding: '0 20px' }}>
          Providing high-quality campus nutrition since 2026. Certified by university alumni.
        </p>
        <p style={{ color: '#E2E8F0', fontSize: '0.75rem' }}>&copy; 2026 CampusEats. All rights reserved.</p>
      </footer>

      <style>{`
        .btn-track:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.1) !important; color: #FF6B35 !important; }
        @media (min-width: 1025px) {
            .home-hero { flex-direction: row !important; text-align: left !important; padding: 80px 0 !important; }
            .hero-content { margin: 0 !important; }
            .hero-content div { justify-content: flex-start !important; }
        }
      `}</style>
    </div>
  );
};

export default Home;
