import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { useToast } from '../../context/ToastContext';
import { API_BASE } from '../../api/config';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({ name: '', price: '', category: 'Snacks', image: '', description: '', available: true });
  const { showToast } = useToast();

  const fetchMenu = async () => {
    try {
      const response = await fetch(`${API_BASE}/menu`);
      const data = await response.json();
      if (response.ok) setMenuItems(data);
    } catch (err) {
      showToast('Inventory retrieval failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const toggleAvailability = async (item) => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/menu/${item.id}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ ...item, available: !item.available })
        });
        if (response.ok) {
            fetchMenu();
            showToast(`${item.name} availability toggled`, 'info');
        }
    } catch (err) {
        showToast('Update logic failure', 'error');
    }
  };

  const handlePriceEdit = async (item, newPrice) => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/menu/${item.id}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ ...item, price: parseFloat(newPrice) || 0 })
        });
        if (response.ok) fetchMenu();
    } catch (err) {
        showToast('Inventory billing failure', 'error');
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/menu`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ ...newItem, price: parseFloat(newItem.price) })
        });
        if (response.ok) {
            fetchMenu();
            showToast(`${newItem.name} engaged in inventory`, 'success');
            setNewItem({ name: '', price: '', category: 'Snacks', image: '', description: '', available: true });
        }
    } catch (err) {
        showToast('Unit engagement failure', 'error');
    }
  };

  const handleDelete = async (id) => {
      try {
          const token = localStorage.getItem('token');
          const response = await fetch(`${API_BASE}/menu/${id}`, {
              method: 'DELETE',
              headers: { 'Authorization': `Bearer ${token}` }
          });
          if (response.ok) {
              fetchMenu();
              showToast('Unit record relinquished', 'error');
          }
      } catch (err) {
          showToast('Record relinquishment failure', 'error');
      }
  };

  return (
    <div style={{ paddingLeft: '260px', minHeight: '100vh', background: '#F8FAFC' }}>
      <AdminSidebar />
      <div style={{ padding: '60px' }}>
        <div style={{ marginBottom: '60px' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>Inventory Hub 🍔</h1>
            <p style={{ color: '#94A3B8', fontSize: '1.1rem', fontWeight: 300 }}>Control canteen offerings, prices and availability.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '50px' }}>
          {/* Menu Table */}
          <div style={{ background: 'white', borderRadius: '30px', border: '1.5px solid #F1F5F9', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
            <div style={{ borderBottom: '2px solid #F8FAFC', padding: '32px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', fontFamily: 'var(--font-display)' }}>Authorized Menu Data</h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ background: '#FAFBFC', borderBottom: '2px solid #F8FAFC', color: '#94A3B8', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', weight: 800 }}>
                    <th style={{ padding: '20px 32px' }}>Inventory Unit</th>
                    <th style={{ padding: '20px 32px' }}>Bill Rate</th>
                    <th style={{ padding: '20px 32px' }}>Authorization</th>
                    <th style={{ padding: '20px 32px' }}>Control</th>
                    </tr>
                </thead>
                <tbody style={{ fontSize: '0.9rem' }}>
                    {loading ? (
                        <tr><td colSpan="4" style={{ textAlign: 'center', padding: '40px' }}>Loading Authorized Stream...</td></tr>
                    ) : (
                        menuItems.map(item => (
                        <tr key={item.id} style={{ borderBottom: '1.5px solid #F8FAFC', transition: '0.2s', opacity: item.available ? 1 : 0.6 }} className="menu-row">
                            <td style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                style={{ width: '54px', height: '54px', borderRadius: '14px', objectFit: 'cover', border: '1.5px solid #F1F5F9' }} 
                                onError={(e) => { e.target.onerror = null; e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80' }}
                            />
                            <div>
                                <p style={{ fontWeight: 800, color: '#0F172A', fontSize: '1rem' }}>{item.name}</p>
                                <span style={{ fontSize: '0.72rem', background: '#F1F5F9', color: '#64748B', padding: '4px 10px', borderRadius: '50px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px' }}>{item.category}</span>
                            </div>
                            </td>
                            <td style={{ padding: '20px 32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'monospace', fontSize: '1.1rem', color: '#0F172A', fontWeight: 900 }}>
                                ₹ <input 
                                    type="number" 
                                    value={item.price} 
                                    onChange={(e) => handlePriceEdit(item, e.target.value)}
                                    style={{ width: '80px', padding: '8px 12px', borderRadius: '12px', border: '1.5px solid #F1F5F9', fontSize: '1rem', fontWeight: 'bold', outline: 'none', background: '#FAFBFC' }} 
                                />
                            </div>
                            </td>
                            <td style={{ padding: '20px 32px' }}>
                                <span style={{ 
                                    fontSize: '0.78rem', 
                                    padding: '6px 14px', 
                                    borderRadius: '50px', 
                                    fontWeight: '800',
                                    background: item.available ? 'var(--primary-light)' : '#FEE2E2', 
                                    color: item.available ? 'var(--primary-dark)' : '#DC2626',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px'
                                }}>
                                    {item.available ? 'In Stock' : 'Null Inv'}
                                </span>
                            </td>
                            <td style={{ padding: '20px 32px' }}>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button 
                                        onClick={() => toggleAvailability(item)}
                                        style={{ padding: '10px 16px', borderRadius: '12px', background: item.available ? '#F1F5F9' : '#FF6B35', color: item.available ? '#64748B' : 'white', fontWeight: '800', fontSize: '0.85rem' }}
                                    >
                                        {item.available ? 'Revoke' : 'Permit'}
                                    </button>
                                    <button onClick={() => handleDelete(item.id)} style={{ padding: '10px 16px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', fontWeight: '800', fontSize: '0.85rem' }}>🗑️</button>
                                </div>
                            </td>
                        </tr>
                        ))
                    )}
                </tbody>
                </table>
            </div>
          </div>

          {/* Add New Item Form */}
          <div className="fade-in" style={{ background: 'white', border: '1.5px solid #E2E8F0', borderRadius: '30px', padding: '40px', boxShadow: 'var(--shadow)', height: 'fit-content', position: 'sticky', top: '60px' }}>
            <h2 style={{ marginBottom: '32px', fontSize: '1.6rem', fontWeight: 800, color: '#0F172A', fontFamily: 'var(--font-display)' }}>New Unit Input</h2>
            <form onSubmit={handleAddItem} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Inventory Title</label>
                <input type="text" placeholder="e.g. Schezwan Fried Rice" value={newItem.name} onChange={(e) => setNewItem({...newItem, name: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '16px', border: '1.5px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', background: '#FAFBFC' }} className="admin-io-input" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Rate (₹)</label>
                    <input type="number" value={newItem.price} onChange={(e) => setNewItem({...newItem, price: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '16px', border: '1.5px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', background: '#FAFBFC' }} className="admin-io-input" />
                </div>
                <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Classification</label>
                    <select value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '16px', border: '1.5px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', background: '#FAFBFC', cursor: 'pointer' }}>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Beverages">Beverages</option>
                    </select>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Authorized Asset URL</label>
                <input type="text" placeholder="https://unsplash.com/..." value={newItem.image} onChange={(e) => setNewItem({...newItem, image: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '16px', border: '1.5px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', background: '#FAFBFC' }} className="admin-io-input" />
              </div>
              <button className="btn-primary" style={{ marginTop: '16px', padding: '16px', borderRadius: '16px', fontSize: '1rem', fontWeight: 900, boxShadow: '0 12px 30px rgba(255,107,53,0.3)' }}>Engage New Unit</button>
            </form>
          </div>
        </div>
      </div>
      <style>{`
        .menu-row:hover { background: #FAFBFC; }
        .admin-io-input:focus { border-color: #FF6B35 !important; box-shadow: 0 4px 15px rgba(255,107,53,0.1) !important; }
      `}</style>
    </div>
  );
};

export default MenuManagement;
