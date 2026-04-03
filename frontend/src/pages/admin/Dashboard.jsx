import React, { useMemo, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { useCart } from '../../context/CartContext';
import StatusBadge from '../../components/StatusBadge';

const Dashboard = () => {
  const { orders, fetchAllOrders } = useCart();

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = orders.filter(o => {
        const dateStr = o.created_at instanceof Date ? o.created_at.toISOString() : String(o.created_at);
        return dateStr.split('T')[0] === today;
    });
    const pendingOrders = orders.filter(o => o.status !== 'Delivered');
    const revenue = todayOrders.reduce((acc, o) => acc + parseFloat(o.total), 0);
    const uniqueUsers = new Set(todayOrders.map(o => o.roll_number)).size;

    return [
      { label: 'Today Orders', value: todayOrders.length, icon: '🛒', color: '#FF6B35' },
      { label: 'Unfulfilled', value: pendingOrders.length, icon: '⏳', color: '#F59E0B' },
      { label: 'Net Revenue', value: `₹${revenue.toFixed(0)}`, icon: '₹', color: '#10B981' },
      { label: 'Active Users', value: uniqueUsers, icon: '👥', color: '#6366F1' }
    ];
  }, [orders]);

  const recentOrders = orders.slice(0, 6);

  return (
    <div style={{ paddingLeft: '260px', minHeight: '100vh', background: '#F8FAFC' }}>
      <AdminSidebar />
      <div style={{ padding: '60px' }}>
        <div style={{ marginBottom: '60px' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>Dashboard Overview</h1>
            <p style={{ color: '#94A3B8', fontSize: '1rem', fontWeight: 300 }}>Unified logistics and financial summary for Terminal Admin.</p>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginBottom: '60px' }}>
          {stats.map(stat => (
            <div key={stat.label} style={{
              background: 'white',
              padding: '32px',
              borderRadius: '24px',
              border: '1.5px solid #F1F5F9',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              transition: 'all 0.3s'
            }} className="admin-stat-card">
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: stat.color,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.4rem'
              }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>{stat.label}</p>
                <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', fontFamily: stat.label.includes('Revenue') ? 'monospace' : 'var(--font-display)' }}>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Orders Table */}
        <div style={{ background: 'white', borderRadius: '24px', padding: '40px', border: '1.5px solid #F1F5F9', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', fontFamily: 'var(--font-display)' }}>Live Logistic Feed</h2>
              <button style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FF6B35', background: 'none' }}>Access All Data →</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #F8FAFC' }}>
                  <th style={{ padding: '20px', fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Code</th>
                  <th style={{ padding: '20px', fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Entity</th>
                  <th style={{ padding: '20px', fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Inventory</th>
                  <th style={{ padding: '20px', fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>Authorized</th>
                  <th style={{ padding: '20px', fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px' }}>State</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '0.9rem' }}>
                {recentOrders.map((order, idx) => (
                  <tr key={order.id} style={{ borderBottom: '1.5px solid #F8FAFC', transition: '0.2s' }} className="admin-row">
                    <td style={{ padding: '20px', fontWeight: 'bold', color: '#FF6B35', fontFamily: 'monospace', fontSize: '0.9rem' }}>#{order.id.slice(-8)}</td>
                    <td style={{ padding: '20px' }}>
                      <p style={{ fontWeight: 800, color: '#0F172A' }}>{order.user_name}</p>
                      <p style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 500 }}>{order.roll_number}</p>
                    </td>
                    <td style={{ padding: '20px', color: '#64748B', fontWeight: 600 }}>{order.items.length} Units</td>
                    <td style={{ padding: '20px', fontWeight: '900', color: '#0F172A', fontFamily: 'monospace', fontSize: '1rem' }}>₹{parseFloat(order.total).toFixed(0)}</td>
                    <td style={{ padding: '20px' }}>
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <style>{`
        .admin-stat-card:hover { transform: translateY(-5px); border-color: #FF6B35; box-shadow: var(--shadow); }
        .admin-row:hover { background: #FAFAFA; }
      `}</style>
    </div>
  );
};

export default Dashboard;
