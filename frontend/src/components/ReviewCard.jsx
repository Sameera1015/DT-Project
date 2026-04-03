import React from 'react';

const ReviewCard = ({ review }) => {
  return (
    <div className="fade-in" style={{
      background: 'white',
      borderRadius: '20px',
      padding: '2rem',
      width: '100%',
      maxWidth: '350px',
      boxShadow: 'var(--shadow)',
      margin: '10px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '25px',
          background: 'var(--primary)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '1.2rem'
        }}>
          {review.user.charAt(0)}
        </div>
        <div>
          <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{review.user}</h4>
          <div style={{ display: 'flex', gap: '2px', fontSize: '0.8rem', color: '#ffc107' }}>
            {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
          </div>
        </div>
      </div>
      <p style={{ color: '#555', fontSize: '0.9rem', fontStyle: 'italic' }}>
        "{review.comment}"
      </p>
    </div>
  );
};

export default ReviewCard;
