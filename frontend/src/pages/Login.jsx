import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [role, setRole] = useState('user');
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [resetRoll, setResetRoll] = useState('');
  
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (isRegistering) {
        const result = await register(name, rollNumber, password);
        if (result.success) {
            showToast("Identity catalogued. Please authorize to enter.", "success");
            setIsRegistering(false);
            setName('');
            setRollNumber('');
            setPassword('');
        } else {
            setError(result.message);
            showToast(result.message, "error");
        }
    } else {
        const result = await login(rollNumber, password, role);
        if (result.success) {
          showToast(`Authorization granted, ${role === 'admin' ? 'Administrator' : 'Student'}!`, 'success');
          // Perform role-based redirect
          navigate(result.role === 'admin' ? '/admin/dashboard' : '/');
        } else {
          setError(result.message);
          showToast(result.message, 'error');
        }
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', overflow: 'hidden', background: 'white' }}>
      {/* Left Half: Background Image */}
      <div style={{ 
          flex: '1.2', 
          background: 'url("https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
      }}>
        {/* Dark Overlay */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(2px)'
        }}></div>

        <div style={{ position: 'relative', textAlign: 'center', padding: '60px', color: 'white' }}>
            <h1 style={{ 
                fontSize: '4.5rem', 
                fontWeight: 800, 
                fontFamily: 'var(--font-display)',
                background: 'linear-gradient(135deg, #FF6B35, #FFD166)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '12px'
            }}>CampusEats</h1>
            <p style={{ fontSize: '1.4rem', fontWeight: 300, color: 'rgba(255,255,255,0.9)', maxWidth: '400px', margin: '0 auto', lineHeight: 1.5 }}>
              The smartest way to get gourmet meals delivered straight to your dorm room.
            </p>
        </div>
      </div>

      {/* Right Half: Login Form */}
      <div style={{ flex: '0.8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', background: 'var(--bg)' }}>
        <div style={{ width: '100%', maxWidth: '380px' }} className="fade-in">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px', color: '#0F172A' }}>
                {isRegistering ? "Join CampusEats ✨" : "Welcome back! 👋"}
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>
                {isRegistering ? "Create an account to start ordering." : "Please enter your details to sign in."}
            </p>
          </div>

          {/* Role Toggle Tabs (Only show for Login) */}
          {!isRegistering && (
            <div style={{ 
                display: 'flex', 
                background: 'white', 
                borderRadius: '99px', 
                padding: '5px', 
                marginBottom: '32px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
              }}>
                <button 
                  onClick={() => setRole('user')}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '99px',
                  background: role === 'user' ? '#FF6B35' : 'transparent',
                  color: role === 'user' ? 'white' : '#94A3B8',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                Student Portal
              </button>
              <button 
                  onClick={() => setRole('admin')}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: '99px',
                    background: role === 'admin' ? '#FF6B35' : 'transparent',
                    color: role === 'admin' ? 'white' : '#94A3B8',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
              >
                  Canteen Admin
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {isRegistering && (
                <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Full Name</label>
                    <input 
                        type="text" 
                        placeholder="John Doe" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required 
                        style={{ width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1.5px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', background: 'white' }}
                        className="login-input"
                    />
                </div>
            )}
            
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                {role === 'admin' ? 'Admin ID' : 'Roll Number'}
              </label>
              <input 
                type="text" 
                placeholder="e.g. CS001" 
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value.toUpperCase())}
                required 
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  border: '1.5px solid #E2E8F0',
                  fontSize: '0.95rem',
                  outline: 'none',
                  background: 'white',
                  transition: 'all 0.3s ease'
                }}
                className="login-input"
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Password</label>
                {!isRegistering && <span onClick={() => setShowModal(true)} style={{ fontSize: '0.75rem', color: '#FF6B35', fontWeight: 700, cursor: 'pointer' }}>Forgot Password?</span>}
              </div>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  border: '1.5px solid #E2E8F0',
                  fontSize: '0.95rem',
                  outline: 'none',
                  background: 'white',
                  transition: 'all 0.3s ease'
                }}
                className="login-input"
              />
            </div>

            {error && <p style={{ color: '#EF4444', fontSize: '0.85rem', textAlign: 'center', fontWeight: '600' }}>{error}</p>}

            <button 
                type="submit" 
                className="btn-primary" 
                style={{ padding: '16px', borderRadius: '14px', fontSize: '0.95rem', background: '#FF6B35', border: 'none', fontWeight: 800, cursor: 'pointer', transition: 'all 0.3s ease' }}
            >
              {isRegistering ? "Register Account" : `Log in as ${role === 'admin' ? 'Admin' : 'Student'}`}
            </button>
          </form>
          
          <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '0.85rem', color: '#94A3B8' }}>
            {isRegistering ? "Already have an account?" : "New to CampusEats?"} 
            <span 
                onClick={() => setIsRegistering(!isRegistering)} 
                style={{ color: '#FF6B35', fontWeight: 700, cursor: 'pointer', marginLeft: '5px' }}
            >
                {isRegistering ? "Sign In" : "Create an Account"}
            </span>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showModal && (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(15, 23, 42, 0.4)',
            backdropFilter: 'blur(10px)',
            zIndex: 2000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px'
        }}>
            <div className="fade-in" style={{
                background: 'white',
                padding: '40px',
                borderRadius: '24px',
                width: '100%',
                maxWidth: '400px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
            }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px', color: '#0F172A' }}>Reset Password</h3>
                <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '24px' }}>Enter your roll number and we'll send a link to your student email.</p>
                
                <input 
                    type="text" 
                    placeholder="Enter Roll Number" 
                    value={resetRoll}
                    onChange={(e) => setResetRoll(e.target.value.toUpperCase())}
                    style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1.5px solid #E2E8F0', fontSize: '0.9rem', marginBottom: '20px', outline: 'none' }} 
                />
                
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                        onClick={() => {
                            showToast("Reset link sent successfully!", "success");
                            setShowModal(false);
                            setResetRoll('');
                        }}
                        style={{ flex: 2, background: '#FF6B35', color: 'white', padding: '12px', borderRadius: '12px', fontWeight: 700 }}
                    >Send Link</button>
                    <button 
                        onClick={() => setShowModal(false)}
                        style={{ flex: 1, background: '#F1F5F9', color: '#64748B', padding: '12px', borderRadius: '12px', fontWeight: 700 }}
                    >Close</button>
                </div>
            </div>
        </div>
      )}

      <style>{`
        .login-input:focus { border-color: #FF6B35 !important; box-shadow: 0 0 0 4px rgba(255,107,53,0.1) !important; }
        .fade-in { animation: slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default Login;
