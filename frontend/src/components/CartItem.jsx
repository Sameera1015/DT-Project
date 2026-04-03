import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="glass" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1.5rem',
      borderRadius: '20px',
      marginBottom: '1rem',
      boxShadow: 'var(--shadow)',
      background: 'white'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <img 
          src={item.image} 
          alt={item.name} 
          style={{ width: '80px', height: '80px', borderRadius: '15px', objectFit: 'cover' }}
          onError={(e) => { e.target.onerror = null; e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80' }}
        />
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '4px' }}>{item.name}</h4>
          <p style={{ color: '#FF6B35', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>₹{item.price}</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '15px', 
          background: '#f4f4f4', 
          padding: '8px 15px', 
          borderRadius: '30px' 
        }}>
          <button 
            onClick={() => updateQuantity(item.id, -1)} 
            style={{ background: 'none', fontSize: '1.2rem', fontWeight: 'bold' }}
          >-</button>
          <span style={{ fontWeight: '600' }}>{item.quantity}</span>
          <button 
            onClick={() => updateQuantity(item.id, 1)} 
            style={{ background: 'none', fontSize: '1.2rem', fontWeight: 'bold' }}
          >+</button>
        </div>
        <button 
          onClick={() => removeFromCart(item.id)}
          style={{ background: 'none', color: '#ff4444', fontWeight: '500' }}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
