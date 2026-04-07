import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FoodCard from '../../components/FoodCard';
import { API_BASE } from '../../api/config';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = [
    { name: 'All', emoji: '🍽️' },
    { name: 'Breakfast', emoji: '🌅' },
    { name: 'Lunch', emoji: '🍱' },
    { name: 'Snacks', emoji: '🍟' },
    { name: 'Beverages', emoji: '🧃' }
  ];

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

  const filteredItems = menuItems.filter(item => 
    (filter === 'All' || item.category === filter) && 
    (item.name.toLowerCase().includes(search.toLowerCase()) || 
     item.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', background: '#FAFAF8' }}>
      <Navbar />
      
      {/* Hero Header */}
      <div style={{ 
          background: 'linear-gradient(135deg, #FFF5F2 0%, #FFF9F7 100%)', 
          padding: '40px 16px 60px', 
          textAlign: 'center',
          borderBottom: '1px solid #F1F5F9'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ 
                fontSize: 'clamp(1.8rem, 8vw, 3.8rem)', 
                fontWeight: 800, 
                fontFamily: 'var(--font-display)', 
                marginBottom: '16px',
                color: '#0F172A',
                letterSpacing: '-1px',
                lineHeight: 1.1
            }}>Explore <span style={{ color: '#FF6B35' }}>Flavorful</span> Bites</h1>
            <p style={{ 
                color: '#64748B', 
                fontSize: 'clamp(0.9rem, 3vw, 1.1rem)', 
                fontWeight: 400, 
                lineHeight: 1.6,
                maxWidth: '500px',
                margin: '0 auto 32px'
            }}>Masterpieces of authentic campus flavors, delivered hot to your doorstep.</p>
            
            {/* Search Bar */}
            <div style={{ position: 'relative', maxWidth: '480px', margin: '0 auto', width: '100%' }}>
                <span style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.2rem', color: '#94A3B8' }}>🔍</span>
                <input 
                    type="text" 
                    placeholder="Search for cravings..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ 
                        width: '100%', 
                        padding: '14px 20px 14px 52px', 
                        borderRadius: '99px', 
                        border: '1.5px solid #F1F5F9', 
                        boxShadow: '0 4px 20px rgba(255,107,53,0.1)',
                        fontSize: '1rem',
                        fontWeight: 500,
                        outline: 'none',
                        background: 'white',
                        transition: 'all 0.3s ease',
                        minHeight: '52px'
                    }}
                    className="menu-search-input"
                />
            </div>
        </div>
      </div>
      
      <div className="container" style={{ padding: '32px 16px' }}>
        {/* Category Filter Pills */}
        <div style={{ 
            display: 'flex', 
            overflowX: 'auto', 
            gap: '12px', 
            justifyContent: 'flex-start', 
            marginBottom: '32px',
            paddingBottom: '8px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            maskImage: 'linear-gradient(to right, black 85%, transparent 100%)'
        }} className="category-scroller">
            {categories.map(cat => (
                <button 
                  key={cat.name} 
                  onClick={() => setFilter(cat.name)}
                  style={{ 
                    padding: '8px 24px', 
                    borderRadius: '12px', 
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    background: filter === cat.name ? '#FF6B35' : 'white',
                    color: filter === cat.name ? 'white' : '#64748B',
                    boxShadow: filter === cat.name ? '0 8px 16px rgba(255, 107, 53, 0.2)' : '0 2px 8px rgba(0,0,0,0.04)',
                    border: '1.5px solid',
                    borderColor: filter === cat.name ? '#FF6B35' : '#F1F5F9',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    whiteSpace: 'nowrap',
                    minHeight: '44px'
                  }}
                  className="filter-pill"
                >
                  <span style={{ fontSize: '1.1rem' }}>{cat.emoji}</span>
                  {cat.name}
                </button>
            ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4" style={{ 
            display: 'grid', 
            gap: '24px'
        }}>
          {loading ? (
              [...Array(4)].map((_, i) => (
                  <div key={i} className="img-loading" style={{ height: '350px', borderRadius: '24px' }}></div>
              ))
          ) : (
                filteredItems.length > 0 ? (
                    filteredItems.map(item => <FoodCard key={item.id} food={item} />)
                ) : (
                    <div style={{ textAlign: 'center', padding: '80px 0', gridColumn: '1/-1' }}>
                        <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🧊</span>
                        <h2 style={{ fontSize: '1.5rem', color: '#0F172A', fontWeight: 800 }}>No results found.</h2>
                        <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginTop: '8px' }}>Try exploring other categories or search terms.</p>
                    </div>
                )
          )}
        </div>
      </div>

      <Footer />

      <style>{`
        .menu-search-input:focus { border-color: #FF6B35 !important; box-shadow: 0 4px 30px rgba(255,107,53,0.15) !important; }
        .filter-pill:active { transform: scale(0.95); }
        .category-scroller::-webkit-scrollbar { display: none; }
        
        @media (min-width: 641px) {
            .md-grid-cols-2 { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1025px) {
            .lg-grid-cols-4 { grid-template-columns: repeat(4, 1fr) !important; }
        }
        @media (max-width: 640px) {
            .grid { grid-template-columns: 1fr !important; gap: 16px !important; }
            .category-scroller { 
                padding: 4px;
                margin: 0 -16px 24px;
                padding-left: 16px;
                padding-right: 40px;
            }
        }
      `}</style>
    </div>
  );
};

export default Menu;
