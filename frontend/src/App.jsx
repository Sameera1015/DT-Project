import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/user/Home';
import Menu from './pages/user/Menu';
import Cart from './pages/user/Cart';
import MyOrders from './pages/user/MyOrders';
import Payment from './pages/user/Payment';
import Dashboard from './pages/admin/Dashboard';
import Orders from './pages/admin/Orders';
import MenuManagement from './pages/admin/MenuManagement';
import Login from './pages/Login';
import DesignThinking from './pages/user/DesignThinking';
import Feedback from './pages/user/Feedback';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/'} />;
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              
              {/* User Routes */}
              <Route path="/" element={<ProtectedRoute role="user"><Home /></ProtectedRoute>} />
              <Route path="/menu" element={<ProtectedRoute role="user"><Menu /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute role="user"><Cart /></ProtectedRoute>} />
              <Route path="/my-orders" element={<ProtectedRoute role="user"><MyOrders /></ProtectedRoute>} />
              <Route path="/payment" element={<ProtectedRoute role="user"><Payment /></ProtectedRoute>} />
              <Route path="/design-thinking" element={<ProtectedRoute role="user"><DesignThinking /></ProtectedRoute>} />
              <Route path="/feedback" element={<ProtectedRoute role="user"><Feedback /></ProtectedRoute>} />

              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><Dashboard /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute role="admin"><Orders /></ProtectedRoute>} />
              <Route path="/admin/menu" element={<ProtectedRoute role="admin"><MenuManagement /></ProtectedRoute>} />
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Router>
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
