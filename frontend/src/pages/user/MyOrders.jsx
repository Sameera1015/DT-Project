import React, { useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import OrderCard from '../../components/OrderCard';
import { Link } from 'react-router-dom';

const MyOrders = () => {
  const { orders, fetchUserOrders } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
        fetchUserOrders(user.rollNumber);
    }
  }, [user]);

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh', background: '#F8FAFC' }}>
      <Navbar />
      <div className="container" style={{ padding: '80px 20px', maxWidth: '1000px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '50px', color: '#0F172A', fontFamily: 'var(--font-display)' }}>Track Orders</h1>

        {orders.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {orders.map(order => (
              <OrderCard key={order.id} order={{
                  ...order,
                  // Normalize API field names to match expected UI props
                  userName: order.user_name,
                  rollNumber: order.roll_number,
                  paymentMethod: order.payment_method,
                  timestamp: order.created_at
              }} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '150px 0', background: 'white', borderRadius: '40px', border: '1px solid #F1F5F9', boxShadow: 'var(--shadow-sm)' }}>
             <div style={{ marginBottom: '32px' }}>
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto', opacity: 0.3 }}>
                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4ZM11 7V13H17V11H13V7H11Z" fill="#64748B" />
                </svg>
            </div>
            <h2 style={{ fontSize: '2rem', color: '#0F172A', marginBottom: '20px', fontWeight: 800, fontFamily: 'var(--font-display)' }}>No Logs Found.</h2>
            <p style={{ color: '#94A3B8', fontSize: '1.1rem', marginBottom: '40px' }}>You haven't authorized any food logistics yet.</p>
            <Link to="/menu" className="btn-primary" style={{ padding: '1rem 3rem', borderRadius: '12px' }}>Explore Menu</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
