import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { useCart } from '../../context/CartContext';
import StatusBadge from '../../components/StatusBadge';

const Orders = () => {
  const { orders, updateOrderStatus, fetchAllOrders } = useCart();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const filteredOrders = orders.filter(o => 
    (filter === 'All' || o.status === filter) && 
    (o.user_name.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search))
  );

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const statusOptions = ['Placed', 'Preparing', 'Ready', 'Delivered'];

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }} className="admin-page-layout">
      <AdminSidebar />
      <div style={{ padding: '40px 24px' }} className="admin-main-content">
        <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontSize: 'clamp(1.5rem, 5vw, 2.22rem)', fontWeight: 800, color: '#0F172A', marginBottom: '8px', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>Logistics Management 📦</h1>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', fontWeight: 300 }}>Review transactions and update order fulfilment statuses.</p>
        </div>

        {/* Filters & Search */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 300px' }}>
              <input 
                type="text" 
                placeholder="Search by name or code..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '12px 20px', borderRadius: '14px', border: '1.5px solid #E2E8F0', background: 'white', fontSize: '0.95rem', minHeight: '52px' }} 
                className="admin-search-input"
              />
          </div>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', width: '100%', scrollbarWidth: 'none' }} className="category-scroller">
            {['All', ...statusOptions].map(opt => (
              <button 
                key={opt} 
                onClick={() => setFilter(opt)}
                style={{ 
                  padding: '8px 20px', 
                  borderRadius: '99px', 
                  background: filter === opt ? '#FF6B35' : 'white',
                  color: filter === opt ? 'white' : '#64748B',
                  boxShadow: filter === opt ? '0 10px 20px rgba(255,107,53,0.2)' : 'none',
                  fontWeight: '800',
                  fontSize: '0.8rem',
                  border: filter === opt ? 'none' : '1.5px solid #E2E8F0',
                  transition: 'all 0.3s ease',
                  whiteSpace: 'nowrap',
                  minHeight: '44px'
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={{ background: 'white', borderRadius: '24px', border: '1.5px solid #F1F5F9', boxShadow: 'var(--shadow)', overflow: 'hidden' }} className="admin-table-container">
          <div style={{ overflowX: 'auto' }} className="responsive-table">
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #F8FAFC', color: '#94A3B8', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800 }}>
                  <th style={{ padding: '20px' }}>ID Code</th>
                  <th style={{ padding: '20px' }}>Entity Details</th>
                  <th style={{ padding: '20px' }}>Consignments</th>
                  <th style={{ padding: '20px' }}>Bill</th>
                  <th style={{ padding: '20px' }}>Control</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '0.88rem' }}>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order, idx) => (
                    <tr key={order.id} style={{ borderBottom: '1.5px solid #F8FAFC', transition: '0.2s' }} className="admin-row">
                      <td style={{ padding: '20px', fontWeight: 'bold', color: '#FF6B35', fontFamily: 'monospace' }}>#{order.id.slice(-8)}</td>
                      <td style={{ padding: '20px' }}>
                        <p style={{ fontWeight: 800, color: '#0F172A' }}>{order.user_name}</p>
                        <p style={{ color: '#94A3B8', fontSize: '0.75rem', fontWeight: 600 }}>{order.roll_number}</p>
                      </td>
                      <td style={{ padding: '20px' }}>
                        <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: '1.5', fontWeight: 600 }}>
                          {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                        </p>
                      </td>
                      <td style={{ padding: '20px', fontWeight: '900', color: '#0F172A', fontFamily: 'monospace' }}>₹{parseFloat(order.total).toFixed(0)}</td>
                      <td style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                          <select 
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            style={{
                              padding: '8px 12px',
                              borderRadius: '10px',
                              border: '1.5px solid #E2E8F0',
                              background: 'white',
                              fontSize: '0.8rem',
                              fontWeight: '800',
                              color: '#475569',
                              minHeight: '44px',
                              cursor: 'pointer'
                            }}
                          >
                            {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                          <StatusBadge status={order.status} />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '100px', color: '#94A3B8', fontSize: '1.1rem', fontWeight: 300 }}>Null Data Log Match.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <style>{`
        .admin-search-input:focus { border-color: #FF6B35 !important; box-shadow: 0 10px 40px rgba(255,107,53,0.1) !important; }
        .admin-row:hover { background: #FAFAFA; }
        .category-scroller::-webkit-scrollbar { display: none; }
        
        @media (min-width: 1025px) {
            .admin-main-content { padding-left: 284px !important; }
        }
        @media (max-width: 1024px) {
            .admin-main-content { padding-top: 80px !important; }
            .admin-table-container { padding: 4px !important; border-radius: 16px !important; }
        }
      `}</style>
    </div>
  );
};

export default Orders;
