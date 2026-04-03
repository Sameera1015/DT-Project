import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, total, placeOrder } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isPlacing, setIsPlacing] = useState(false);

  const tax = total * 0.05;
  const deliveryFee = total > 0 ? 15 : 0;
  const finalTotal = total + tax + deliveryFee;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setIsPlacing(true);
    
    const result = await placeOrder(user, cart, paymentMethod, {
        subtotal: total,
        tax: tax,
        total: finalTotal
    });

    if (result.success) {
        navigate('/my-orders');
    }
    setIsPlacing(false);
  };

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', background: '#F8FAFC' }}>
      <Navbar />
      <div className="container" style={{ padding: '32px 16px' }}>
        <h1 style={{ fontSize: 'clamp(1.8rem, 6vw, 3rem)', fontWeight: 800, marginBottom: '24px', color: '#0F172A', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>Authorized Basket 🥡</h1>

        {cart.length > 0 ? (
          <div className="cart-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'start' }}>
            
            {/* Cart Items List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map(item => (
                <div key={item.id} className="cart-item fade-in" style={{
                  background: 'white',
                  borderRadius: '24px',
                  padding: '16px',
                  display: 'flex',
                  gap: '16px',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1.5px solid #F1F5F9',
                  transition: '0.3s'
                }}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover' }} 
                    onError={(e) => { e.target.onerror = null; e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80' }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', marginBottom: '4px', lineHeight: 1.2 }}>{item.name}</h3>
                            <p style={{ color: '#FF6B35', fontWeight: '900', fontFamily: 'monospace', fontSize: '0.9rem' }}>₹{item.price}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} style={{ padding: '8px', background: 'none', color: '#EF4444', fontSize: '1.2rem', minHeight: '44px', minWidth: '44px' }}>🗑️</button>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#F8FAFC', padding: '4px', borderRadius: '50px', border: '1px solid #F1F5F9' }}>
                            <button onClick={() => updateQuantity(item.id, -1)} style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'white', border: '1px solid #F1F5F9', fontSize: '1.2rem', fontWeight: 'bold' }}>-</button>
                            <span style={{ fontWeight: '800', width: '20px', textAlign: 'center', fontSize: '0.9rem' }}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'white', border: '1px solid #F1F5F9', fontSize: '1.2rem', fontWeight: 'bold' }}>+</button>
                        </div>
                        <p style={{ fontWeight: '900', color: '#0F172A', fontFamily: 'monospace', fontSize: '1rem' }}>₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="order-summary-card" style={{ background: 'white', borderRadius: '32px', padding: '32px', boxShadow: 'var(--shadow)', border: '1.5px solid #F1F5F9', position: 'sticky', top: '100px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '24px', color: '#0F172A', fontFamily: 'var(--font-display)' }}>Logistics Bill</h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>
                        <span>Subtotal (Net)</span>
                        <span style={{ fontWeight: 800, color: '#0F172A', fontFamily: 'monospace' }}>₹{total.toFixed(0)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>
                        <span>Authorized Tax (5%)</span>
                        <span style={{ fontWeight: 800, color: '#0F172A', fontFamily: 'monospace' }}>₹{tax.toFixed(0)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>
                        <span>Service Logistics</span>
                        <span style={{ fontWeight: 800, color: '#0F172A', fontFamily: 'monospace' }}>₹{deliveryFee}</span>
                    </div>
                    <div style={{ height: '1.5px', background: '#F1F5F9', margin: '8px 0' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', color: '#0F172A', fontWeight: 900 }}>
                        <span>Total Pay</span>
                        <span style={{ color: '#FF6B35', fontFamily: 'monospace' }}>₹{finalTotal.toFixed(0)}</span>
                    </div>
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <p style={{ fontWeight: '800', fontSize: '0.75rem', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '1px' }}>Payment Protocol</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        {['UPI', 'Cash'].map(method => (
                            <button 
                                key={method}
                                onClick={() => setPaymentMethod(method)}
                                style={{
                                    padding: '12px',
                                    borderRadius: '16px',
                                    background: paymentMethod === method ? '#0F172A' : '#FAFBFC',
                                    color: paymentMethod === method ? 'white' : '#64748B',
                                    fontWeight: 800,
                                    fontSize: '0.85rem',
                                    border: '1.5px solid',
                                    borderColor: paymentMethod === method ? '#0F172A' : '#F1F5F9',
                                    transition: '0.2s',
                                    minHeight: '52px'
                                }}
                            >{method}</button>
                        ))}
                    </div>
                </div>

                <button 
                    onClick={handleCheckout}
                    disabled={isPlacing}
                    className="btn-primary" 
                    style={{ width: '100%', padding: '18px', borderRadius: '16px', fontSize: '1.05rem', fontWeight: 900, boxShadow: '0 12px 40px rgba(255,107,53,0.25)', minHeight: '60px' }}
                >
                    {isPlacing ? "Authorizing..." : "Initialize Order 🚀"}
                </button>
                <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600 }}>Securely encrypted transaction.</p>
            </div>

          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: '32px', border: '1.5px solid #F1F5F9', boxShadow: 'var(--shadow-sm)' }}>
             <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '4rem' }}>🧺</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', color: '#0F172A', marginBottom: '12px', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Your basket is null.</h2>
            <p style={{ color: '#94A3B8', fontSize: '1rem', marginBottom: '32px' }}>Authorize some flavored entities first.</p>
            <Link to="/menu" className="btn-primary" style={{ padding: '0.8rem 2.5rem', borderRadius: '12px' }}>Explore Menu</Link>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 1024px) {
            .cart-layout { grid-template-columns: 1fr !important; gap: 24px !important; }
            .order-summary-card { position: static !important; width: 100% !important; }
        }
        @media (max-width: 640px) {
            .cart-item { 
                gap: 12px !important;
                padding: 12px !important;
            }
            .cart-item img { width: 70px !important; height: 70px !important; }
            .cart-item h3 { font-size: 0.95rem !important; }
            .order-summary-card { padding: 24px 16px !important; border-radius: 24px !important; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
