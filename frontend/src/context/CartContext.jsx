import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';
import { API_BASE } from '../api/config';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const fetchUserOrders = async (rollNumber) => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/orders/${rollNumber}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (response.ok) setOrders(data);
    } catch (err) {
        console.error('Fetch Orders Error:', err);
    }
  };

  const fetchAllOrders = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/orders`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (response.ok) setOrders(data);
    } catch (err) {
        console.error('Fetch Admin Orders Error:', err);
    }
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast("Item removed from basket", "error");
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const placeOrder = async (user, cartItems, paymentMethod, totals) => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/orders`, {
          method: 'POST',
          headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
              user_name: user.name,
              roll_number: user.rollNumber,
              items: cartItems,
              subtotal: totals.subtotal,
              tax: totals.tax,
              total: totals.total,
              payment_method: paymentMethod
          })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Logistics failed.');

        clearCart();
        showToast("Order logistics initialized!", "success");
        return { success: true, orderId: data.order_id };
    } catch (err) {
        showToast(err.message, 'error');
        return { success: false };
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/orders/${orderId}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'State update failed.');

        // Refresh orders after status update
        fetchAllOrders();
        showToast(`Logistics updated to ${status}`, "info");
    } catch (err) {
        showToast(err.message, 'error');
    }
  };

  const total = cart.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, 
      clearCart, placeOrder, total, cartCount, orders, 
      updateOrderStatus, fetchUserOrders, fetchAllOrders 
    }}>
      {children}
    </CartContext.Provider>
  );
};
