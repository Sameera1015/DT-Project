import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';

const Payment = () => {
  const { cart, placeOrder } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const totals = location.state?.totals || { total: 0, subtotal: 0, tax: 0, discount: 0 };
  
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const orderId = placeOrder(user, cart, paymentMethod, totals);
      setOrderDetails({ id: orderId, total: totals.total });
      setIsProcessing(false);
    }, 2000);
  };

  if (orderDetails) {
    return (
      <div style={{ paddingTop: '64px', textAlign: 'center', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8FAFC' }}>
        <Navbar />
        <div className="fade-in" style={{ 
            background: 'white', 
            padding: '80px', 
            borderRadius: '40px', 
            boxShadow: 'var(--shadow-lg)', 
            border: '1.5px solid #F1F5F9', 
            maxWidth: '640px',
            position: 'relative',
            overflow: 'hidden'
        }}>
          {/* Confetti Placeholder Effect */}
          <div style={{ fontSize: '6rem', marginBottom: '40px' }}>🎪</div>
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px', color: '#10B981', fontFamily: 'var(--font-display)' }}>Payment Confirmed.</h2>
          <p style={{ color: '#64748B', fontSize: '1.25rem', marginBottom: '40px' }}>
            Authorization Success. Order ID: <b style={{ color: '#FF6B35', fontFamily: 'monospace' }}>#{orderDetails.id.slice(-8)}</b>
          </p>
          <div style={{ background: '#F8FAFC', padding: '32px', borderRadius: '24px', marginBottom: '40px', border: '1.5px solid #F1F5F9' }}>
             <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>Logistics Status</p>
             <h3 style={{ fontSize: '2.5rem', color: '#0F172A', fontWeight: 800 }}>15-20 Mins</h3>
          </div>
          <button 
            onClick={() => navigate('/my-orders')} 
            className="btn-primary" 
            style={{ width: '100%', padding: '1.4rem', borderRadius: '18px', fontSize: '1.1rem', boxShadow: '0 12px 30px rgba(16,185,129,0.2)' }}
          >
            Track in Real-time
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh', background: '#F8FAFC' }}>
      <Navbar />
      <div className="container" style={{ padding: '80px 20px', maxWidth: '1000px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '50px', color: '#0F172A', fontFamily: 'var(--font-display)' }}>Financial Gateway</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '60px' }}>
          {/* Methods */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {[
              { id: 'upi', name: 'Secure UPI Portal', desc: 'Google Pay, PhonePe, Bhim UPI', icon: '⚡' },
              { id: 'card', name: 'Credit / Debit Authorization', desc: 'Secure encryption (AES-256)', icon: '🛡️' },
              { id: 'cash', name: 'Cash on Delivery / Pickup', desc: 'Physical currency at counter', icon: '💵' }
            ].map(method => (
              <div 
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  padding: '28px',
                  background: 'white',
                  borderRadius: '24px',
                  boxShadow: paymentMethod === method.id ? '0 12px 40px rgba(255,107,53,0.15)' : 'var(--shadow-sm)',
                  cursor: 'pointer',
                  border: paymentMethod === method.id ? '2.5px solid #FF6B35' : '1.5px solid #F1F5F9',
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                className={paymentMethod === method.id ? 'active-method' : ''}
              >
                <div style={{ 
                    fontSize: '2.2rem', 
                    width: '74px', 
                    height: '74px', 
                    background: paymentMethod === method.id ? 'var(--primary-light)' : '#F8FAFC', 
                    borderRadius: '20px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    transition: '0.4s'
                }}>{method.icon}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>{method.name}</h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: '4px' }}>{method.desc}</p>
                </div>
                <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: '2px solid #E2E8F0',
                    background: paymentMethod === method.id ? '#FF6B35' : 'transparent',
                    boxShadow: paymentMethod === method.id ? '0 0 0 4px rgba(255,107,53,0.1)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: '0.3s'
                }}>
                    {paymentMethod === method.id && <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: '50%' }} />}
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Card */}
          <div className="fade-in" style={{ 
              background: 'white', 
              borderRadius: '30px', 
              padding: '40px', 
              height: 'fit-content', 
              boxShadow: 'var(--shadow)', 
              border: '1.5px solid #F1F5F9' 
          }}>
            <h2 style={{ marginBottom: '32px', fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', fontFamily: 'var(--font-display)' }}>Authentication Invoice</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '18px', color: '#64748B', fontSize: '0.95rem' }}>
              <span style={{ fontWeight: 500 }}>Balance to Authorize</span>
              <span style={{ fontWeight: 800, fontFamily: 'monospace' }}>₹{totals.total.toFixed(2)}</span>
            </div>
            <div style={{ height: '1.5px', background: '#F1F5F9', margin: '24px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px', fontWeight: 900, fontSize: '1.7rem', color: '#0F172A' }}>
              <span>Payable Sum</span>
              <span style={{ color: '#FF6B35', fontFamily: 'monospace' }}>₹{totals.total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handlePay} 
              disabled={isProcessing}
              className="btn-primary" 
              style={{ 
                  width: '100%', 
                  padding: '1.4rem', 
                  opacity: isProcessing ? 0.7 : 1, 
                  borderRadius: '16px', 
                  fontSize: '1.1rem',
                  boxShadow: '0 12px 30px rgba(255,107,53,0.3)'
              }}
            >
              {isProcessing ? 'Verifying Credentials...' : `Authorize Authorization (₹${totals.total.toFixed(0)})`}
            </button>
          </div>
        </div>
      </div>
      
      <style>{`
        .active-method { transform: scale(1.02); }
      `}</style>
    </div>
  );
};

export default Payment;
