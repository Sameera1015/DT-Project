import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // Seeded random rating between 3.5 and 5.0
  const rating = (3.5 + (food.id * 1.7) % 1.5).toFixed(1);
  const reviewCount = Math.floor(50 + (food.id * 43) % 400);

  const handleAdd = () => {
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
        addToCart(food);
    }
    
    showToast(`Added ${quantity} x ${food.name} to cart!`, 'success');
    
    setTimeout(() => {
        setIsAdding(false);
        setQuantity(1);
    }, 1500);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ 
            color: i <= Math.floor(rating) ? '#FFD166' : '#E2E8F0', 
            fontSize: '12px' 
        }}>★</span>
      );
    }
    return stars;
  };

  return (
    <div className="food-card" style={{
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)',
      transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
      width: '100%',
      maxWidth: '300px',
      margin: '12px',
      position: 'relative'
    }}>
      <style>{`
        .food-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }
        .food-card:hover .food-img {
          transform: scale(1.08);
        }
        .btn-add:active {
          transform: scale(0.96);
        }
      `}</style>

      {/* Image Section */}
      <div style={{ 
        height: '200px', 
        overflow: 'hidden', 
        position: 'relative',
        background: 'linear-gradient(135deg, #FFE8DE, #FFF0EB)'
      }} className={!imgLoaded ? 'img-loading' : ''}>
        <img 
          loading="lazy"
          src={food.image} 
          alt={food.name} 
          onLoad={() => setImgLoaded(true)}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', 
            transition: '0.4s ease',
            opacity: imgLoaded ? 1 : 0,
            filter: !food.available ? 'grayscale(100%)' : 'none'
          }}
          className="food-img"
          onError={(e) => { e.target.onerror = null; e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80' }}
        />
        
        {/* Category Badge */}
        <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(8px)',
            padding: '4px 10px',
            borderRadius: '99px',
            fontSize: '0.68rem',
            fontWeight: '700',
            color: '#0F172A',
            textTransform: 'uppercase',
            letterSpacing: '0.8px'
        }}>
            {food.category}
        </div>

        {/* Top Pick Badge */}
        {rating >= 4.5 && (
            <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'linear-gradient(135deg, #FF6B35, #FFD166)',
                color: 'white',
                fontSize: '0.65rem',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '99px',
                boxShadow: '0 2px 8px rgba(255,107,53,0.3)'
            }}>
                ⭐ Top Pick
            </div>
        )}

        {/* Out of Stock Overlay */}
        {!food.available && (
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(255,255,255,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(2px)'
            }}>
                <span style={{ 
                    background: '#0F172A', 
                    color: 'white', 
                    padding: '8px 16px', 
                    borderRadius: '50px', 
                    fontWeight: '800', 
                    fontSize: '0.8rem',
                    textTransform: 'uppercase'
                }}>Out of Stock</span>
            </div>
        )}
      </div>

      {/* Content Section */}
      <div style={{ padding: '24px' }}>
        <div style={{ marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ display: 'flex', gap: '2px' }}>{renderStars()}</div>
            <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '600' }}>{rating} ({reviewCount})</span>
        </div>

        <h3 style={{ 
            fontSize: '1.2rem', 
            fontWeight: 800, 
            color: '#0F172A', 
            marginBottom: '8px',
            fontFamily: 'var(--font-display)'
        }}>{food.name}</h3>
        
        <p style={{ 
            color: '#64748B', 
            fontSize: '0.85rem', 
            marginBottom: '20px', 
            height: '40px', 
            overflow: 'hidden',
            lineHeight: 1.5
        }}>
          {food.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontWeight: '800', fontSize: '1.3rem', color: '#0F172A', fontFamily: 'monospace' }}>₹{food.price}</span>
            
            {food.available && (
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px', 
                    background: '#F8FAFC', 
                    padding: '4px 6px', 
                    borderRadius: '99px' 
                }}>
                    <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                        style={{ 
                            width: '28px', 
                            height: '28px', 
                            borderRadius: '50%', 
                            background: 'white', 
                            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            color: '#64748B'
                        }}
                    >-</button>
                    <span style={{ fontWeight: '700', width: '20px', textAlign: 'center', fontSize: '0.9rem' }}>{quantity}</span>
                    <button 
                        onClick={() => setQuantity(quantity + 1)} 
                        style={{ 
                            width: '28px', 
                            height: '28px', 
                            borderRadius: '50%', 
                            background: 'white', 
                            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            color: '#64748B'
                        }}
                    >+</button>
                </div>
            )}
        </div>

        <button 
          className="btn-add" 
          disabled={!food.available}
          style={{ 
            width: '100%', 
            padding: '12px', 
            fontSize: '0.88rem', 
            borderRadius: '12px',
            background: food.available ? 'var(--primary)' : '#E2E8F0',
            color: food.available ? 'white' : '#94A3B8',
            fontWeight: '700',
            border: 'none',
            cursor: food.available ? 'pointer' : 'not-allowed',
            transition: '0.2s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onClick={handleAdd}
        >
          {isAdding ? "✓ Added!" : (!food.available ? "Unavailable" : "Add to Cart")}
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
