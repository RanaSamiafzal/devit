import React, { useState } from 'react';

export default function About() {
  const [selectedArtisan, setSelectedArtisan] = useState(null);

  const team = [
    {
      id: 'julian',
      name: 'Julian Thorne',
      role: 'Founder & Lead Architect',
      snippet: 'A pioneer in minimal interface design with over 15 years of engineering experience.',
      bio: 'Julian founded DevIT in 2018 with a vision to merge structural engineering discipline with the quiet beauty of high-end aesthetics. Before starting the studio, Julian led UI architecture teams at some of the world\'s largest software houses, architecting interfaces used by millions daily.',
      quote: 'Essentialism in code isn\'t about doing less—it\'s about making every line of code carry the weight of three. We craft architectures that disappear, leaving only experience.'
    },
    {
      id: 'elena',
      name: 'Elena Moretti',
      role: 'Creative Director',
      snippet: 'Translating abstract brand values into tangible, emotional digital experiences.',
      bio: 'Elena is an award-winning brand designer who believes digital products should feel as organic and premium as a physical artifact. She spent a decade designing brand identities in Milan and London before moving to Arizona to bring warm desert minimalism to software design.',
      quote: 'If a user interface feels like a cold grid of inputs, we\'ve failed. It should feel like a warm breeze—natural, inviting, and effortless in its flow.'
    },
    {
      id: 'marcus',
      name: 'Marcus Chen',
      role: 'Head of Engineering',
      snippet: 'Expert in building scalable, resilient backends that disappear into the user experience.',
      bio: 'Marcus is obsessed with performance. He has designed distributed database backends that power real-time transactional platforms. At DevIT, Marcus ensures the aesthetic beauty of Elena\'s designs are supported by highly efficient, zero-downtime microservices.',
      quote: 'The highest compliment our database engineering can receive is for the client to never have to think about it. True backend engineering is invisible.'
    },
    {
      id: 'sarah',
      name: 'Sarah Jenkins',
      role: 'Strategy Lead',
      snippet: 'Connecting technical possibilities with business objectives for maximum market impact.',
      bio: 'Sarah has over 12 years of startup consulting and product strategy experience. She works closely with clients to prioritize development roadmaps, ensuring that visual and technical milestones align directly with core KPI improvements and funding targets.',
      quote: 'We don\'t build pretty software just because it looks nice. We build elegant software because clean design converts better and clean code scales faster.'
    }
  ];

  return (
    <div className="fade-in">
      {/* About Hero */}
      <section style={{ padding: '100px 0 60px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h1 className="title-section" style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Rooted in Simplicity.</h1>
          <p className="text-lead" style={{ fontSize: '1.25rem' }}>
            We strip away the noise to build digital solutions that resonate. DevIT is where sun-baked aesthetics meet rigorous engineering.
          </p>
        </div>
      </section>

      {/* Our Journey Story */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-headline)', marginBottom: '24px', textAlign: 'center' }}>Our Journey</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: 'var(--on-surface-variant)', fontSize: '1.1rem', lineHeight: '1.8' }}>
            <p>
              DevIT began as a small collective of designers and engineers who shared a single frustration: the digital world was becoming too loud. We saw brands lost in a sea of complexity, sacrificing clarity for features that didn't serve their mission.
            </p>
            <p>
              Inspired by the quiet strength of desert landscapes, we established our studio on the principle of <strong>"Essentialism in Code."</strong> We don't just build websites; we craft digital legacies through disciplined minimalism and warm, human-centric design.
            </p>
            <p>
              Today, we partner with visionary brands globally, translating complex technical requirements into elegant, high-performing experiences that feel as natural as the earth itself.
            </p>
          </div>
        </div>
      </section>

      {/* The Pillars of Our Practice */}
      <section style={{ padding: '100px 0', backgroundColor: 'var(--surface-container-low)', borderBottom: '1px solid var(--outline)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="title-section">Pillars of Our Practice</h2>
            <p className="text-lead" style={{ fontSize: '1.15rem' }}>The core principles that guide every decision we make.</p>
          </div>

          <div className="grid-3">
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>Integrity</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                We believe in radical transparency. Our code is clean, our pricing is honest, and our word is our bond. No hidden retainers, no proprietary lock-ins.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>Innovation</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                Simplicity is the ultimate sophistication. We innovate by finding the most direct path to the solution, avoiding bloated frameworks and unnecessary code layers.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>Impact</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                Every line of code should serve a purpose. We measure our success by the tangible results we deliver to you: faster load times, higher conversions, and easier scaling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Artisans */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="title-section">Meet the Artisans</h2>
            <p className="text-lead" style={{ fontSize: '1.15rem' }}>The engineers and designers behind the sun-baked simplicity.</p>
          </div>

          <div className="grid-4">
            {team.map(member => (
              <div 
                key={member.id} 
                className="card" 
                onClick={() => setSelectedArtisan(member)}
                style={{ 
                  cursor: 'pointer',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  textAlign: 'center',
                  borderColor: selectedArtisan?.id === member.id ? 'var(--primary)' : 'var(--outline)',
                  backgroundColor: selectedArtisan?.id === member.id ? 'var(--primary-light)' : 'var(--surface-container-lowest)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {/* Avatar Placeholder Vector */}
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--surface-container-high)', 
                  margin: '0 auto 12px auto',
                  border: '1px solid var(--outline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-headline)', marginBottom: '4px' }}>{member.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{member.role}</p>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', lineHeight: '1.5' }}>{member.snippet}</p>
                <button className="btn-text" style={{ fontSize: '0.85rem', justifyContent: 'center', marginTop: '8px' }}>
                  View Bio &rarr;
                </button>
              </div>
            ))}
          </div>

          {/* Expanded Artisan Bio Box */}
          {selectedArtisan && (
            <div style={{ 
              marginTop: '48px', 
              padding: '40px', 
              backgroundColor: 'var(--surface-container-high)', 
              borderRadius: '12px',
              border: '1px solid var(--outline)',
              animation: 'fadeIn 0.4s ease',
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: '40px'
            }} className="grid-2">
              
              <div>
                <span style={{ 
                  fontSize: '0.8rem', 
                  fontWeight: '600', 
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  display: 'block',
                  marginBottom: '4px'
                }}>
                  Team Spotlight
                </span>
                <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-headline)' }}>{selectedArtisan.name}</h3>
                <p style={{ color: 'var(--secondary)', fontWeight: '600', fontSize: '0.9rem', marginBottom: '24px' }}>{selectedArtisan.role}</p>
                
                <div style={{ 
                  fontStyle: 'italic', 
                  borderLeft: '2px solid var(--primary)', 
                  paddingLeft: '16px',
                  color: 'var(--on-surface-variant)',
                  fontSize: '0.95rem'
                }}>
                  "{selectedArtisan.quote}"
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', gap: '20px' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px', fontFamily: 'var(--font-body)' }}>Professional Biography</h4>
                  <p style={{ color: 'var(--on-surface-variant)', lineHeight: '1.7', fontSize: '1rem' }}>{selectedArtisan.bio}</p>
                </div>
                <button 
                  className="btn btn-secondary" 
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => setSelectedArtisan(null)}
                >
                  Close Profile Spotlight
                </button>
              </div>

            </div>
          )}

        </div>
      </section>
    </div>
  );
}
