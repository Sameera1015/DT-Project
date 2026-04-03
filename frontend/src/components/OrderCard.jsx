import React, { useState } from 'react';
import StatusBadge from './StatusBadge';

const OrderCard = ({ order }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fade-in card" style={{
      padding: '20px',
      marginBottom: '16px',
      transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer'
    }} onClick={() => setIsExpanded(!isExpanded)}>
       <style>{`
         .card:hover { border-color: rgba(255,107,53,0.3); transform: translateY(-3px); box-shadow: var(--shadow); }
       `}</style>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ minWidth: '120px', flex: '1' }}>
          <h4 style={{ fontSize: 'clamp(0.8rem, 3vw, 0.9rem)', fontWeight: 800, marginBottom: '2px', color: '#0F172A', fontFamily: 'var(--font-mono)' }}>#{order.id.slice(-8)}</h4>
          <p style={{ color: '#94A3B8', fontSize: '0.75rem', fontWeight: 600 }}>{new Date(order.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'flex-end', flex: '1' }}>
          <span style={{ fontWeight: '900', fontSize: 'clamp(1rem, 4vw, 1.2rem)', color: '#0F172A', fontFamily: 'var(--font-mono)' }}>₹{parseFloat(order.total).toFixed(0)}</span>
          <StatusBadge status={order.status} />
          <span style={{ color: '#64748B', transform: isExpanded ? 'rotate(180deg)' : 'none', transition: '0.3s', fontSize: '0.75rem' }}>▼</span>
        </div>
      </div>

      {isExpanded && (
        <div className="fade-in" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1.5px solid #F8FAFC' }}>
          <div style={{ marginBottom: '12px' }}>
            <p style={{ fontWeight: '800', marginBottom: '8px', fontSize: '0.65rem', textTransform: 'uppercase', color: '#94A3B8', letterSpacing: '0.8px' }}>Ordered Entities:</p>
            {order.items.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.85rem', color: '#334155' }}>
                <span style={{ fontWeight: 700, flex: 1 }}>{item.quantity}x {item.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, marginLeft: '12px' }}>₹{(parseFloat(item.price) * item.quantity).toFixed(0)}</span>
              </div>
            ))}
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '0.78rem', paddingTop: '12px', borderTop: '1px dashed #F1F5F9', flexWrap: 'wrap', gap: '8px' }}>
            <span>Protocol: <b style={{ color: '#0F172A' }}>{order.paymentMethod.toUpperCase()}</b></span>
            <span>Tax Authorized: <b style={{ fontFamily: 'var(--font-mono)', color: '#0F172A' }}>₹{parseFloat(order.tax).toFixed(0)}</b></span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCard;
