import React, { useState, useMemo } from 'react';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, total: subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const tax = useMemo(() => subtotal * 0.05, [subtotal]);
  const finalTotal = useMemo(() => subtotal + tax - discount, [subtotal, tax, discount]);

  const applyPromo = () => {
    if (promoCode === 'CAMPUS10') {
      setDiscount(subtotal * 0.1);
      showToast('10% Discount Applied!', 'success');
    } else {
      showToast('Invalid Promo Code', 'error');
    }
  };

  const handleCheckout = () => {
    navigate('/payment', { state: { totals: { subtotal, tax, discount, total: finalTotal } } });
  };

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh', background: '#F8FAFC' }}>
      <Navbar />

      <div className="container" style={{ padding: '80px 20px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '50px', color: '#0F172A', fontFamily: 'var(--font-display)' }}>Your Basket</h1>

        {cart.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '60px' }}>
            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'white',
                  padding: '24px',
                  borderRadius: '24px',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1.5px solid #F1F5F9',
                  transition: '0.3s'
                }} className="cart-item-row">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ width: '90px', height: '90px', borderRadius: '16px', objectFit: 'cover' }} 
                    onError={(e) => { e.target.onerror = null; e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80' }}
                  />
                  <div style={{ marginLeft: '25px', flex: 1 }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '6px' }}>{item.name}</h3>
                    <p style={{ color: '#FF6B35', fontWeight: '800', fontFamily: 'monospace', fontSize: '1.1rem' }}>₹{item.price}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#F8FAFC', padding: '6px 14px', borderRadius: '99px' }}>
                      <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', fontWeight: '800', color: '#64748B', fontSize: '1.2rem' }}>-</button>
                      <span style={{ fontWeight: '800', fontSize: '1rem', width: '22px', textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', fontWeight: '800', color: '#64748B', fontSize: '1.2rem' }}>+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ color: '#EF4444', background: 'rgba(239, 68, 68, 0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', cursor: 'pointer' }}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="fade-in" style={{
              background: 'white',
              borderRadius: '30px',
              padding: '40px',
              height: 'fit-content',
              boxShadow: 'var(--shadow)',
              border: '1.5px solid #F1F5F9',
              position: 'sticky',
              top: '100px'
            }}>
              <h2 style={{ marginBottom: '32px', fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontFamily: 'var(--font-display)' }}>Financial Summary</h2>
              
              <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
                <input 
                  type="text" 
                  placeholder="Insert Promo Code" 
                  value={promoCode}
                  onInput={(e) => setPromoCode(e.target.value.toUpperCase())}
                  style={{ flex: 1, padding: '14px 24px', borderRadius: '16px', border: '1.5px solid #F1F5F9', outline: 'none', fontSize: '0.9rem', background: '#FAFBFC' }} 
                  className="promo-input"
                />
                <button onClick={applyPromo} style={{ background: '#0F172A', color: 'white', padding: '0 24px', borderRadius: '16px', fontWeight: '700', fontSize: '0.9rem' }}>Apply</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '40px', paddingBottom: '32px', borderBottom: '1px solid #F1F5F9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: '#64748B', fontWeight: 500 }}>Culinary Total</span>
                  <span style={{ fontWeight: 700, fontFamily: 'monospace' }}>₹{subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: '#64748B', fontWeight: 500 }}>Tax & Charges (5%)</span>
                  <span style={{ fontWeight: 700, fontFamily: 'monospace' }}>₹{tax.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10B981', fontSize: '0.95rem', fontWeight: '800' }}>
                    <span>Promotion Applied</span>
                    <span style={{ fontFamily: 'monospace' }}>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ height: '10px' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '900', fontSize: '1.6rem', color: '#0F172A' }}>
                  <span>To Pay</span>
                  <span style={{ color: '#FF6B35', fontFamily: 'monospace' }}>₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button className="btn-primary" style={{ width: '100%', padding: '1.25rem', borderRadius: '16px', fontSize: '1.1rem', boxShadow: '0 12px 30px rgba(255,107,53,0.3)' }} onClick={handleCheckout}>
                Complete Order
              </button>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '150px 0', background: 'white', borderRadius: '40px', border: '1px solid #F1F5F9', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ marginBottom: '32px' }}>
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto' }}>
                    <path d="M11 21C11.5523 21 12 20.5523 12 20C12 19.4477 11.5523 19 11 19C10.4477 19 10 19.4477 10 20C10 20.5523 10.4477 21 11 21Z" fill="#F1F5F9" />
                    <path d="M19 21C19.5523 21 20 20.5523 20 20C20 19.4477 19.5523 19 19 19C18.4477 19 18 19.4477 18 20C18 20.5523 18.4477 21 19 21Z" fill="#F1F5F9" />
                    <path d="M7 18H20.3L22 4H5L4.5 2H2V4H3.5L6.5 18H7Z" fill="#E2E8F0" />
                </svg>
            </div>
            <h2 style={{ fontSize: '2rem', color: '#0F172A', marginBottom: '20px', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Your Basket is Empty.</h2>
            <p style={{ color: '#94A3B8', fontSize: '1.1rem', marginBottom: '40px' }}>Discover authentic flavors and add items to begin.</p>
            <Link to="/menu" className="btn-primary" style={{ padding: '1rem 3rem', borderRadius: '12px' }}>Browse Menu</Link>
          </div>
        )}
      </div>

      <style>{`
        .cart-item-row:hover { transform: scale(1.01); border-color: #FF6B35; box-shadow: var(--shadow); }
        .promo-input:focus { border-color: #FF6B35 !important; }
      `}</style>
    </div>
  );
};

export default Cart;
