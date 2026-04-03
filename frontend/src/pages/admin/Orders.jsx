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
    <div style={{ paddingLeft: '260px', minHeight: '100vh', background: '#F8FAFC' }}>
      <AdminSidebar />
      <div style={{ padding: '60px' }}>
        <div style={{ marginBottom: '50px' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>Logistics Management 📦</h1>
            <p style={{ color: '#94A3B8', fontSize: '1.1rem', fontWeight: 300 }}>Review transactions and update order fulfilment statuses.</p>
        </div>

        {/* Filters & Search */}
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center', marginBottom: '50px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
              <input 
                type="text" 
                placeholder="Search by name or order code..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '16px 24px', borderRadius: '16px', border: '1.5px solid #E2E8F0', boxShadow: 'var(--shadow-sm)', background: 'white', fontSize: '0.95rem', outline: 'none' }} 
                className="admin-search-input"
              />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['All', ...statusOptions].map(opt => (
              <button 
                key={opt} 
                onClick={() => setFilter(opt)}
                style={{ 
                  padding: '10px 24px', 
                  borderRadius: '99px', 
                  background: filter === opt ? '#FF6B35' : 'white',
                  color: filter === opt ? 'white' : '#64748B',
                  boxShadow: filter === opt ? '0 10px 20px rgba(255,107,53,0.2)' : 'none',
                  fontWeight: '800',
                  fontSize: '0.85rem',
                  border: filter === opt ? 'none' : '1.5px solid #E2E8F0',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={{ background: 'white', borderRadius: '30px', border: '1.5px solid #F1F5F9', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1000px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #F8FAFC', color: '#94A3B8', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', weight: 800 }}>
                <th style={{ padding: '24px' }}>Logistics ID</th>
                <th style={{ padding: '24px' }}>Entity Details</th>
                <th style={{ padding: '24px' }}>Consignments</th>
                <th style={{ padding: '24px' }}>Authorized Bill</th>
                <th style={{ padding: '24px' }}>State Control</th>
              </tr>
            </thead>
            <tbody style={{ fontSize: '0.9rem' }}>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, idx) => (
                  <tr key={order.id} style={{ borderBottom: '1.5px solid #F8FAFC', background: idx % 2 !== 0 ? '#FAFAFA' : 'white', transition: 'all 0.2s' }}>
                    <td style={{ padding: '24px', fontWeight: 'bold', color: '#FF6B35', fontFamily: 'monospace', fontSize: '0.95rem' }}>#{order.id.slice(-8)}</td>
                    <td style={{ padding: '24px' }}>
                      <p style={{ fontWeight: 800, color: '#0F172A' }}>{order.user_name}</p>
                      <p style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 600 }}>{order.roll_number}</p>
                    </td>
                    <td style={{ padding: '24px' }}>
                      <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: '1.6', fontWeight: 600 }}>
                        {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>
                    </td>
                    <td style={{ padding: '24px', fontWeight: '900', color: '#0F172A', fontFamily: 'monospace', fontSize: '1.1rem' }}>₹{parseFloat(order.total).toFixed(0)}</td>
                    <td style={{ padding: '24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          style={{
                            padding: '10px 16px',
                            borderRadius: '12px',
                            border: '1.5px solid #E2E8F0',
                            background: 'white',
                            fontSize: '0.85rem',
                            fontWeight: '800',
                            outline: 'none',
                            color: '#475569',
                            cursor: 'pointer'
                          }}
                          className="status-selector"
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
                  <td colSpan="5" style={{ textAlign: 'center', padding: '150px', color: '#94A3B8', fontSize: '1.2rem', fontWeight: 300, fontFamily: 'var(--font-display)' }}>Null Data Log Match.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <style>{`
        .admin-search-input:focus { border-color: #FF6B35 !important; box-shadow: 0 10px 40px rgba(255,107,53,0.15) !important; }
        .status-selector:focus { border-color: #FF6B35 !important; box-shadow: 0 4px 15px rgba(255,107,53,0.1) !important; }
      `}</style>
    </div>
  );
};

export default Orders;
