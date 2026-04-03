import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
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
    <div style={{ paddingTop: '64px', minHeight: '100vh', background: '#FAFAF8' }}>
      <Navbar />
      
      {/* Hero Header */}
      <div style={{ 
          background: 'linear-gradient(135deg, #FFF5F2 0%, #FFF9F7 100%)', 
          padding: '80px 20px 100px', 
          textAlign: 'center',
          borderBottom: '1px solid #F1F5F9'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ 
                fontSize: '3.8rem', 
                fontWeight: 800, 
                fontFamily: 'var(--font-display)', 
                marginBottom: '16px',
                color: '#0F172A',
                letterSpacing: '-1.5px'
            }}>Explore <span style={{ color: '#FF6B35' }}>Flavorful</span> Bites</h1>
            <p style={{ 
                color: '#64748B', 
                fontSize: '1.2rem', 
                fontWeight: 400, 
                lineHeight: 1.6,
                maxWidth: '500px',
                margin: '0 auto 40px'
            }}>Masterpieces of authentic campus flavors, delivered hot to your doorstep in 15-20 minutes.</p>
            
            {/* Search Bar */}
            <div style={{ position: 'relative', maxWidth: '480px', margin: '0 auto', width: '100%' }}>
                <span style={{ position: 'absolute', left: '18px', top: '51%', transform: 'translateY(-50%)', fontSize: '1.2rem', color: '#94A3B8' }}>🔍</span>
                <input 
                    type="text" 
                    placeholder="Search by name, description or cravings..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ 
                        width: '100%', 
                        padding: '16px 20px 16px 52px', 
                        borderRadius: '99px', 
                        border: '1.5px solid #F1F5F9', 
                        boxShadow: '0 4px 20px rgba(255,107,53,0.12)',
                        fontSize: '1rem',
                        fontWeight: 500,
                        outline: 'none',
                        background: 'white',
                        transition: 'all 0.3s ease'
                    }}
                    className="menu-search-input"
                />
            </div>
        </div>
      </div>
      
      <div className="container" style={{ padding: '60px 20px' }}>
        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '60px' }}>
            {categories.map(cat => (
                <button 
                  key={cat.name} 
                  onClick={() => setFilter(cat.name)}
                  style={{ 
                    padding: '10px 24px', 
                    borderRadius: '99px', 
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    background: filter === cat.name ? '#FF6B35' : 'white',
                    color: filter === cat.name ? 'white' : '#64748B',
                    boxShadow: filter === cat.name ? '0 8px 20px rgba(255, 107, 53, 0.25)' : '0 2px 8px rgba(0,0,0,0.03)',
                    border: '1.5px solid',
                    borderColor: filter === cat.name ? '#FF6B35' : '#E2E8F0',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  className="filter-pill"
                >
                  <span style={{ fontSize: '1.2rem' }}>{cat.emoji}</span>
                  {cat.name}
                </button>
            ))}
        </div>

        {/* Menu Grid */}
        <div className="menu-grid" style={{ 
            display: 'grid', 
            gap: '24px', 
            justifyContent: 'center',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
        }}>
          {loading ? (
              [...Array(6)].map((_, i) => (
                  <div key={i} className="img-loading" style={{ height: '350px', borderRadius: '20px' }}></div>
              ))
          ) : (
                filteredItems.length > 0 ? (
                    filteredItems.map(item => <FoodCard key={item.id} food={item} />)
                ) : (
                    <div style={{ textAlign: 'center', padding: '100px 0', gridColumn: '1/4' }}>
                    <span style={{ fontSize: '4rem', display: 'block', marginBottom: '20px' }}>🧊</span>
                    <h2 style={{ fontSize: '1.5rem', color: '#0F172A', fontWeight: 800 }}>No results match your cravings.</h2>
                    <p style={{ color: '#94A3B8', fontSize: '1rem', marginTop: '8px' }}>Try exploring other categories or search terms.</p>
                    </div>
                )
          )}
        </div>
      </div>

      <style>{`
        .menu-search-input:focus { border-color: #FF6B35 !important; box-shadow: 0 4px 30px rgba(255,107,53,0.2) !important; }
        .filter-pill:hover { border-color: #FF6B35; transform: translateY(-2px); }
        @media (max-width: 600px) {
            .menu-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Menu;
