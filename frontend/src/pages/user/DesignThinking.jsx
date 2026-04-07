import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const DesignThinking = () => {
  const roadmap = [
    {
      stage: 'Empathize',
      icon: '🔍',
      color: '#FF6B35',
      title: 'Empathy Map & Research',
      content: 'We conducted user interviews and observed the canteen rush. Our Empathy Map revealed:',
      subitems: [
        { label: 'Think', text: 'Where is my order? Is there enough food left?' },
        { label: 'Feel', text: 'Anxious, hungry, frustrated by long queues.' },
        { label: 'Say', text: '"I wish I could order from my room."' },
        { label: 'Do', text: 'Wait in line for 20 mins, occasionally skip meals.' }
      ]
    },
    {
      stage: 'Define',
      icon: '🎯',
      color: '#4F46E5',
      title: 'Defining the Problem',
      content: 'Based on our research, we defined the core problem:',
      description: 'Students face difficulty in tracking food availability and face inequality in service due to chaotic physical queues. The need is for a transparent, efficient ordering system.',
      persona: {
        name: 'Arjun, 19',
        role: 'College Student',
        goals: ['Save time during breaks', 'Ensure food is available before walking to canteen'],
        pains: ['Missing classes due to slow service', 'Losing 15 mins just to find out a dish is out of stock']
      }
    },
    {
      stage: 'Ideate',
      icon: '💡',
      color: '#10B981',
      title: 'Brainstorming Solutions',
      content: 'We brainstormed several solutions focused on Availability and Equality:',
      subitems: [
        { label: 'Live Inventory', text: 'Real-time stock tracking to prevent out-of-stock orders.' },
        { label: 'Digital Token System', text: 'Ensuring "First Come First Served" through time-stamped tokens.' },
        { label: 'Pre-ordering', text: 'Skipping physical queues entirely.' }
      ]
    },
    {
      stage: 'Prototype',
      icon: '🎨',
      color: '#F59E0B',
      title: 'Design Flow & Wireframes',
      content: 'We focused on a "Mobile-First" approach for high-speed interactions.',
      details: 'Product design flow centers on a 3-tap order process: Browse → Add → Checkout. Layouts use high-contrast primary buttons for accessibility in bright environments.'
    },
    {
      stage: 'Test',
      icon: '🧪',
      color: '#EC4899',
      title: 'User Feedback & Iteration',
      content: 'Early testers loved the speed but asked for better order notifications.',
      iterations: [
        { from: 'Simple Order List', to: 'Real-time Status Progress Bar' },
        { from: 'Plain Cart', to: 'Cart with Quick-Modify Increments' }
      ]
    }
  ];

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: '#FAFAF8' }}>
      <Navbar />
      
      <div className="container" style={{ padding: '0 24px', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 8vw, 4rem)', 
            fontWeight: 800, 
            fontFamily: 'var(--font-display)',
            marginBottom: '16px'
          }}>
            Design <span style={{ color: '#FF6B35' }}>Thinking</span> Process
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#64748B', maxWidth: '600px', margin: '0 auto' }}>
            How we built CampusEats: From identifying student pain points to a fully functional digital canteen.
          </p>
        </div>

        {/* Problem Statement Section */}
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '24px', 
          boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
          marginBottom: '60px',
          borderLeft: '8px solid #FF6B35'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px', color: '#0F172A' }}>1. Problem Statement</h2>
          <p style={{ fontSize: '1.1rem', color: '#334155', lineHeight: 1.6 }}>
            The current campus canteen system suffers from <strong>chaotic queues</strong>, <strong>inventory unpredictability</strong>, and <strong>unequal service access</strong>. Our mission was to bring <strong>Availability, Equality, and a Premium User Experience</strong> to campus dining.
          </p>
        </div>

        {/* Stages Timeline */}
        <div style={{ position: 'relative', marginBottom: '80px' }}>
          {/* Vertical line for desktop */}
          <div className="timeline-line" style={{ 
            position: 'absolute', 
            left: '32px', 
            top: 20, bottom: 20, 
            width: '2px', 
            background: '#E2E8F0',
            zIndex: 1
          }} />

          {roadmap.map((item, index) => (
            <div key={index} className="fade-in" style={{ 
              display: 'flex', 
              gap: '24px', 
              marginBottom: '48px',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{ 
                minWidth: '64px', 
                height: '64px', 
                borderRadius: '20px', 
                background: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: `0 10px 30px rgba(0,0,0,0.05)`,
                border: `2px solid ${item.color}`
              }}>
                {item.icon}
              </div>
              
              <div style={{ 
                flex: 1, 
                background: 'white', 
                padding: '32px', 
                borderRadius: '24px', 
                boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                border: '1.5px solid #F1F5F9'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 900, 
                    color: item.color, 
                    textTransform: 'uppercase', 
                    letterSpacing: '1px',
                    padding: '4px 12px',
                    background: `${item.color}15`,
                    borderRadius: '50px'
                  }}>Stage {index + 1}: {item.stage}</span>
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '16px', color: '#0F172A' }}>{item.title}</h3>
                <p style={{ color: '#64748B', marginBottom: '20px', lineHeight: 1.6 }}>{item.content}</p>

                {/* Specific stage contents */}
                {item.subitems && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    {item.subitems.map((sub, idx) => (
                      <div key={idx} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '16px' }}>
                        <span style={{ fontWeight: 800, color: '#0F172A', display: 'block', marginBottom: '4px' }}>{sub.label}</span>
                        <span style={{ fontSize: '0.85rem', color: '#64748B' }}>{sub.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {item.persona && (
                  <div style={{ borderTop: '1px dashed #E2E8F0', paddingTop: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#4F46E5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>
                      <div>
                        <span style={{ fontWeight: 800, color: '#0F172A' }}>{item.persona.name}</span>
                        <span style={{ fontSize: '0.8rem', color: '#64748B', display: 'block' }}>{item.persona.role}</span>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.6, textTransform: 'uppercase' }}>Goals</span>
                        <ul style={{ fontSize: '0.85rem', paddingLeft: '16px', color: '#334155' }}>
                          {item.persona.goals.map((g, i) => <li key={i}>{g}</li>)}
                        </ul>
                      </div>
                      <div>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.6, textTransform: 'uppercase' }}>Pain Points</span>
                        <ul style={{ fontSize: '0.85rem', paddingLeft: '16px', color: '#334155' }}>
                          {item.persona.pains.map((p, i) => <li key={i}>{p}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {item.details && <p style={{ fontSize: '0.9rem', color: '#334155', fontStyle: 'italic', background: '#FFF7ED', padding: '12px', borderRadius: '12px', borderLeft: '4px solid #F59E0B' }}>{item.details}</p>}
                
                {item.iterations && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {item.iterations.map((iter, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem' }}>
                        <span style={{ padding: '4px 8px', background: '#F1F5F9', borderRadius: '6px', color: '#94A3B8' }}>{iter.from}</span>
                        <span>→</span>
                        <span style={{ padding: '4px 8px', background: '#EC489915', borderRadius: '6px', color: '#EC4899', fontWeight: 700 }}>{iter.to}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Customer Journey Map Section */}
        <div style={{ 
          background: '#0F172A', 
          color: 'white', 
          padding: '48px', 
          borderRadius: '32px', 
          marginBottom: '80px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '32px', textAlign: 'center' }}>7. Customer Journey Map</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
            gap: '20px',
            position: 'relative'
          }}>
            {[
              { phase: 'Awareness', action: 'Feeling Hungry' },
              { phase: 'Search', action: 'Browsing Menu' },
              { phase: 'Purchase', action: 'Ordering App' },
              { phase: 'Wait', action: 'Token Update' },
              { phase: 'Fulfillment', action: 'Quick Pickup' }
            ].map((step, i) => (
              <div key={i} style={{ textAlign: 'center', background: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: '20px' }}>
                <span style={{ color: '#FF6B35', fontWeight: 900, fontSize: '2rem', display: 'block', marginBottom: '8px' }}>{i + 1}</span>
                <span style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>{step.phase}</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{step.action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { display: none; }
          .fade-in { flex-direction: column; }
        }
      `}</style>
    </div>
  );
};

export default DesignThinking;
