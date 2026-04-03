import React, { useState } from 'react';
import StatusBadge from './StatusBadge';

const OrderCard = ({ order }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fade-in" style={{
      background: 'white',
      borderRadius: '20px',
      padding: '24px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
      marginBottom: '15px',
      border: '1px solid #F1F5F9'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        cursor: 'pointer'
      }} onClick={() => setIsExpanded(!isExpanded)}>
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '6px', color: '#0F172A', fontFamily: 'var(--font-mono)' }}>#{order.id.slice(-8)}</h4>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 500 }}>{new Date(order.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontWeight: '700', fontSize: '1.2rem', color: '#0F172A', fontFamily: 'var(--font-mono)' }}>₹{parseFloat(order.total).toFixed(0)}</span>
          <StatusBadge status={order.status} />
          <span style={{ color: '#64748B', transform: isExpanded ? 'rotate(180deg)' : 'none', transition: '0.3s' }}>▼</span>
        </div>
      </div>

      {isExpanded && (
        <div className="fade-in" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1.5px solid #F8FAFC' }}>
          <div style={{ marginBottom: '15px' }}>
            <p style={{ fontWeight: '600', marginBottom: '12px', fontSize: '0.85rem', textTransform: 'uppercase', color: '#94A3B8' }}>Ordered Items:</p>
            {order.items.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.9rem', color: '#334155' }}>
                <span style={{ fontWeight: 500 }}>{item.quantity}x {item.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>₹{(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '0.85rem', paddingTop: '10px', borderTop: '1px dashed #F1F5F9' }}>
            <span>Payment Method: <b>{order.paymentMethod.toUpperCase()}</b></span>
            <span>Tax included: <b style={{ fontFamily: 'var(--font-mono)' }}>₹{parseFloat(order.tax).toFixed(2)}</b></span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCard;
