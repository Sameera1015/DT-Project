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
      const result = await register(name, rollNumber, password, role);
      if (result.success) {
        showToast("Account created! Please login to continue.", "success");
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
        showToast(`Welcome! Login successful.`, 'success');
        navigate(result.role === 'admin' ? '/admin/dashboard' : '/');
      } else {
        setError(result.message);
        showToast(result.message, 'error');
      }
    }
  };

  return (
    <div className="login-page" style={{ height: '100vh', display: 'flex', overflow: 'hidden', background: 'white' }}>
      <style>{`
        @media (max-width: 1024px) {
            .login-page { flex-direction: column !important; overflow-y: auto !important; height: auto !important; min-height: 100vh !important; }
            .login-hero { flex: none !important; height: 320px !important; }
            .login-form-container { flex: 1 !important; padding: 40px 20px !important; }
            .login-card { max-width: 100% !important; margin: 0 auto !important; }
            .login-hero h1 { font-size: 3rem !important; }
            .login-hero p { font-size: 1.1rem !important; }
        }
      `}</style>

      {/* Left Half: Background Image */}
      <div className="login-hero" style={{
        flex: '1.2',
        background: 'url("https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        transition: 'all 0.5s ease'
      }}>
        {/* Dark Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(2px)'
        }}></div>

        <div style={{ position: 'relative', textAlign: 'center', padding: '40px', color: 'white', maxWidth: '500px' }}>
          <h1 style={{
            fontSize: '4.5rem',
            fontWeight: 800,
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #FF6B35, #FFD166)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '12px'
          }}>CampusEats</h1>
          <p style={{ fontSize: '1.3rem', fontWeight: 300, color: 'rgba(255,255,255,0.95)', lineHeight: 1.5 }}>
            The smartest way to get gourmet meals delivered straight to your dorm room.
          </p>
        </div>
      </div>

      {/* Right Half: Login Form */}
      <div className="login-form-container" style={{ flex: '0.8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', background: 'var(--bg)' }}>
        <div style={{ width: '100%', maxWidth: '380px' }} className="fade-in login-card">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px', color: '#0F172A', fontFamily: 'var(--font-display)' }}>
              Welcome to CampusEats
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', fontWeight: 600 }}>
              Order your favorite campus meals quickly and easily
            </p>
          </div>

          {/* Login/Register Toggle Tabs */}
          <div style={{
            display: 'flex',
            background: 'white',
            borderRadius: '16px',
            padding: '6px',
            marginBottom: '32px',
            border: '1.5px solid #F1F5F9',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <button
              type="button"
              onClick={() => setIsRegistering(false)}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '12px',
                background: !isRegistering ? '#FF6B35' : 'transparent',
                color: !isRegistering ? 'white' : '#94A3B8',
                fontWeight: 800,
                fontSize: '0.82rem',
                minHeight: '44px'
              }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setIsRegistering(true)}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '12px',
                background: isRegistering ? '#FF6B35' : 'transparent',
                color: isRegistering ? 'white' : '#94A3B8',
                fontWeight: 800,
                fontSize: '0.82rem',
                minHeight: '44px'
              }}
            >
              Create Account
            </button>
          </div>

          {/* Role Selection */}
          <div style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '28px',
            padding: '0 4px'
          }}>
            <button
              type="button"
              onClick={() => setRole('user')}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '12px',
                border: '1.5px solid ' + (role === 'user' ? '#FF6B35' : '#F1F5F9'),
                background: role === 'user' ? 'rgba(255, 107, 53, 0.05)' : 'white',
                color: role === 'user' ? '#FF6B35' : '#64748B',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <span style={{ fontSize: '1rem' }}>👤</span> User
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '12px',
                border: '1.5px solid ' + (role === 'admin' ? '#FF6B35' : '#F1F5F9'),
                background: role === 'admin' ? 'rgba(255, 107, 53, 0.05)' : 'white',
                color: role === 'admin' ? '#FF6B35' : '#64748B',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <span style={{ fontSize: '1rem' }}>🛡️</span> Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {isRegistering && (
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Raheem Sulthan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '14px', border: '1.5px solid #F1F5F9', fontSize: '0.95rem', outline: 'none', background: 'white', minHeight: '52px' }}
                  className="login-input"
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                {role === 'admin' ? "Admin ID" : "Roll Number"}
              </label>
              <input
                type="text"
                placeholder={role === 'admin' ? "e.g. ADMIN01" : "e.g. CS001"}
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value.toUpperCase())}
                required
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '14px',
                  border: '1.5px solid #F1F5F9',
                  fontSize: '0.95rem',
                  outline: 'none',
                  background: 'white',
                  transition: 'all 0.3s ease',
                  minHeight: '52px'
                }}
                className="login-input"
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', display: 'block', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Password</label>
                {!isRegistering && <span onClick={() => setShowModal(true)} style={{ fontSize: '0.75rem', color: '#FF6B35', fontWeight: 800, cursor: 'pointer' }}>Forgotten?</span>}
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '14px',
                  border: '1.5px solid #F1F5F9',
                  fontSize: '0.95rem',
                  outline: 'none',
                  background: 'white',
                  transition: 'all 0.3s ease',
                  minHeight: '52px'
                }}
                className="login-input"
              />
            </div>

            {error && <p style={{ color: '#EF4444', fontSize: '0.85rem', textAlign: 'center', fontWeight: '700', padding: '12px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '12px' }}>{error}</p>}

            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '16px', borderRadius: '14px', fontSize: '1rem', background: '#FF6B35', border: 'none', fontWeight: 900, cursor: 'pointer', minHeight: '56px', marginTop: '12px', boxShadow: '0 12px 30px rgba(255,107,53,0.3)' }}
            >
              {isRegistering ? (role === 'admin' ? "Register as Admin" : "Create User Account") : (role === 'admin' ? "Login as Admin" : "Login to Order")}
            </button>
          </form>

          <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>
            {!isRegistering ? (
              <>
                Don't have an account?
                <span
                  onClick={() => setIsRegistering(true)}
                  style={{ color: '#FF6B35', fontWeight: 800, cursor: 'pointer', marginLeft: '8px' }}
                >
                  Create one
                </span>
              </>
            ) : (
              <>
                Already have an account?
                <span
                  onClick={() => setIsRegistering(false)}
                  style={{ color: '#FF6B35', fontWeight: 800, cursor: 'pointer', marginLeft: '8px' }}
                >
                  Login
                </span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Reset Password Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(12px)',
          zIndex: 2000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="fade-in" style={{
            background: 'white',
            padding: '40px 32px',
            borderRadius: '32px',
            width: '100%',
            maxWidth: '400px',
            boxShadow: '0 30px 100px rgba(0,0,0,0.15)'
          }}>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '12px', color: '#0F172A', fontFamily: 'var(--font-display)' }}>Reset Password</h3>
            <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '28px', lineHeight: 1.6 }}>Please enter your roll number to reset your password.</p>

            <input
              type="text"
              placeholder="Enter Roll Number"
              value={resetRoll}
              onChange={(e) => setResetRoll(e.target.value.toUpperCase())}
              style={{ width: '100%', padding: '16px', borderRadius: '16px', border: '1.5px solid #F1F5F9', fontSize: '0.95rem', marginBottom: '24px', outline: 'none', minHeight: '52px' }}
            />

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  showToast("Logistics: Reset link dispatched.", "success");
                  setShowModal(false);
                  setResetRoll('');
                }}
                style={{ flex: 2, background: '#FF6B35', color: 'white', padding: '14px', borderRadius: '16px', fontWeight: 900, minHeight: '52px' }}
              >Send Link</button>
              <button
                onClick={() => setShowModal(false)}
                style={{ flex: 1, background: '#F1F5F9', color: '#64748B', padding: '14px', borderRadius: '16px', fontWeight: 800, minHeight: '52px' }}
              >Close</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .login-input:focus { border-color: #FF6B35 !important; box-shadow: 0 4px 15px rgba(255,107,53,0.1) !important; }
      `}</style>
    </div>
  );
};

export default Login;
