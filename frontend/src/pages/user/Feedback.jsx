import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { API_BASE } from '../../api/config';

const Feedback = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
        showToast("Please provide a brief description of your experience.", "error");
        return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/feedback/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: user.name,
          rollNumber: user.rollNumber,
          rating,
          description
        })
      });

      const data = await response.json();
      if (response.ok) {
        showToast(data.message, "success");
        setDescription('');
        setRating(5);
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      showToast(err.message || "Failed to submit feedback.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: '#FAFAF8' }}>
      <Navbar />
      
      <div className="container" style={{ maxWidth: '600px', padding: '40px 20px' }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '32px', 
          boxShadow: '0 20px 60px rgba(0,0,0,0.05)',
          textAlign: 'center'
        }} className="fade-in">
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>⭐</span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', color: '#0F172A' }}>Share Your Thoughts</h1>
          <p style={{ color: '#64748B', marginBottom: '40px' }}>Your feedback helps us make CampusEats better for everyone.</p>

          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            {/* Rating Stars */}
            <div style={{ marginBottom: '32px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '16px', textAlign: 'center' }}>
                How would you rate your experience?
              </label>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    style={{
                      fontSize: '2rem',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: star <= rating ? '#FF6B35' : '#E2E8F0',
                      transition: 'transform 0.2s ease',
                      transform: star <= rating ? 'scale(1.1)' : 'scale(1)'
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* Description Textarea */}
            <div style={{ marginBottom: '32px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '12px' }}>
                Tell us more about it
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="The food was great and arrived on time! Maybe add more desserts to the menu?"
                style={{
                  width: '100%',
                  minHeight: '150px',
                  padding: '20px',
                  borderRadius: '20px',
                  border: '1.5px solid #F1F5F9',
                  background: '#F8FAFC',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'none',
                  transition: 'all 0.3s ease'
                }}
                className="feedback-textarea"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '18px',
                borderRadius: '16px',
                fontSize: '1.1rem',
                opacity: submitting ? 0.7 : 1,
                cursor: submitting ? 'not-allowed' : 'pointer'
              }}
            >
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      </div>

      <Footer />

      <style>{`
        .feedback-textarea:focus { border-color: #FF6B35 !important; background: white !important; box-shadow: 0 10px 30px rgba(255,107,53,0.1) !important; }
      `}</style>
    </div>
  );
};

export default Feedback;
