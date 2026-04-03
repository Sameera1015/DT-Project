import React from 'react';

const StatusBadge = ({ status }) => {
  const getColors = (status) => {
    switch (status) {
      case 'Placed': return { bg: '#e0f2fe', color: '#0ea5e9' };
      case 'Preparing': return { bg: '#fff7ed', color: '#f97316' };
      case 'Ready': return { bg: '#f0fdf4', color: '#22c55e' };
      case 'Delivered': return { bg: '#f8fafc', color: '#64748b' };
      default: return { bg: '#f1f5f9', color: '#64748b' };
    }
  };

  const colors = getColors(status);

  return (
    <span style={{
      background: colors.bg,
      color: colors.color,
      padding: '4px 12px',
      borderRadius: '99px',
      fontSize: '0.7rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      display: 'inline-block'
    }}>
      {status}
    </span>
  );
};

export default StatusBadge;
