import React from 'react';

const OrderStatus = ({ status }) => {
  const steps = ['Placed', 'Preparing', 'Ready'];
  const currentStep = steps.indexOf(status);

  return (
    <div className="glass" style={{
      width: '100%',
      maxWidth: '600px',
      padding: '2.5rem',
      borderRadius: '30px',
      margin: '2rem auto',
      textAlign: 'center',
      boxShadow: 'var(--shadow)',
      background: 'white'
    }}>
      <h3 style={{ marginBottom: '2.5rem', fontSize: '1.4rem' }}>Order Timeline</h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '10%',
          right: '10%',
          height: '4px',
          background: '#eee',
          zIndex: 0
        }}>
          <div style={{
            height: '100%',
            width: `${(currentStep / (steps.length - 1)) * 100}%`,
            background: 'var(--primary)',
            transition: 'width 1s ease-in-out'
          }} />
        </div>

        {steps.map((step, index) => (
          <div key={step} style={{ zIndex: 1, position: 'relative', width: '33%' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: index <= currentStep ? 'var(--primary)' : 'white',
              border: `4px solid ${index <= currentStep ? 'var(--primary)' : '#eee'}`,
              color: index <= currentStep ? 'white' : '#ccc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              margin: '0 auto 15px auto',
              transition: 'var(--transition)'
            }}>
              {index + 1}
            </div>
            <span style={{ 
              fontSize: '0.9rem', 
              fontWeight: index <= currentStep ? 700 : 400,
              color: index <= currentStep ? 'var(--dark)' : '#ccc'
            }}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderStatus;
