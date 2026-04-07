import React, { createContext, useContext, useState, useEffect } from 'react';
import { API_BASE } from '../api/config';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (rollNumber, password, role) => {
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rollNumber, password, role })
      });

      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Authorization key mismatch.');

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      
      return { success: true, role: data.user.role };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const register = async (name, rollNumber, password, role) => {
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, rollNumber, password, role })
        });
  
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'Identity catalogue failed.');
        return { success: true };
      } catch (err) {
        return { success: false, message: err.message };
      }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
