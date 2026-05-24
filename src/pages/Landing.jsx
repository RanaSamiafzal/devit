import React, { useState } from 'react';

export default function Landing({ setPage }) {
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    if (waitlistEmail.trim()) {
      setWaitlistSubmitted(true);
      setWaitlistEmail('');
    }
  };

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section style={{ padding: '120px 0 80px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
          <span style={{ 
            color: 'var(--primary)', 
            fontWeight: '600', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em',
            fontSize: '0.85rem',
            display: 'block',
            marginBottom: '16px'
          }}>
            DevIT Portfolio & Studio
          </span>
          <h1 className="title-hero" style={{ marginBottom: '24px' }}>
            Engineering the Future of SaaS
          </h1>
          <p className="text-lead" style={{ marginBottom: '40px', maxWidth: '720px', marginInline: 'auto' }}>
            We blend technical precision with sun-baked simplicity to build digital ecosystems that scale. Rooted in essentialism, designed for longevity.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setPage('contact')}>
              Discuss Your Project
            </button>
            <button className="btn btn-secondary" onClick={() => setPage('services')}>
              Explore Our Expertise
            </button>
          </div>
        </div>
      </section>

      {/* Built for Longevity (Features) */}
      <section style={{ padding: '100px 0', backgroundColor: 'var(--surface-container-low)', borderBottom: '1px solid var(--outline)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px', maxWidth: '640px', marginInline: 'auto' }}>
            <h2 className="title-section">Built for Longevity</h2>
            <p className="text-lead" style={{ fontSize: '1.15rem' }}>
              We eliminate technical noise to deliver robust solutions designed to evolve.
            </p>
          </div>

          <div className="grid-3">
            {/* Efficiency */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary-light)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--primary)'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)' }}>Efficiency</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                Streamlined development pipelines that prioritize speed without compromising structural integrity. We ship fast, we ship clean.
              </p>
            </div>

            {/* Scalability */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary-light)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--primary)'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                  <line x1="6" y1="6" x2="6.01" y2="6"/>
                  <line x1="6" y1="18" x2="6.01" y2="18"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)' }}>Scalability</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                Architectures designed to evolve. Our SaaS solutions handle growth gracefully, adapting to your expanding user base seamlessly.
              </p>
            </div>

            {/* Innovation */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary-light)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--primary)'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)' }}>Innovation</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>
                Pushing the boundaries of what's possible with modern tech stacks, while maintaining the warmth of human-centric design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Craftsmanship */}
      <section style={{ padding: '100px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '64px', flexWrap: 'wrap', gap: '24px' }}>
            <div style={{ maxWidth: '580px' }}>
              <h2 className="title-section">Featured Craftsmanship</h2>
              <p className="text-lead" style={{ fontSize: '1.15rem' }}>
                A curated selection of digital products built to scale and delight.
              </p>
            </div>
            <button className="btn btn-secondary" onClick={() => setPage('portfolio')}>
              View all projects &rarr;
            </button>
          </div>

          <div className="grid-2">
            {/* Project 1 */}
            <div className="card-project" style={{ cursor: 'pointer' }} onClick={() => setPage('portfolio')}>
              <div style={{ 
                height: '320px', 
                backgroundColor: 'var(--surface-container-high)', 
                borderRadius: '8px', 
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid var(--outline)'
              }} className="project-img-container">
                {/* Abstract warm illustration represent Lumina Analytics */}
                <div style={{
                  position: 'absolute',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #c2652a 0%, #8c3c3c 100%)',
                  opacity: 0.85,
                  filter: 'blur(30px)',
                  transform: 'translateY(-20px)'
                }}></div>
                <div style={{
                  zIndex: 1,
                  textAlign: 'center',
                  padding: '24px'
                }}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
                    <path d="M3 3v18h18"/>
                    <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/>
                  </svg>
                  <p style={{ fontFamily: 'var(--font-headline)', fontSize: '2rem', color: '#ffffff', textShadow: '0 2px 10px rgba(58, 48, 42, 0.2)' }}>Lumina Analytics</p>
                </div>
              </div>
              <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '8px' }}>Lumina Analytics</h3>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem' }}>Data visualization and real-time intelligence for the modern enterprise.</p>
            </div>

            {/* Project 2 */}
            <div className="card-project" style={{ cursor: 'pointer' }} onClick={() => setPage('portfolio')}>
              <div style={{ 
                height: '320px', 
                backgroundColor: 'var(--surface-container-high)', 
                borderRadius: '8px', 
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid var(--outline)'
              }} className="project-img-container">
                {/* Abstract warm illustration represent Terra Cloud */}
                <div style={{
                  position: 'absolute',
                  width: '240px',
                  height: '160px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #eae2da 0%, #c2652a 100%)',
                  opacity: 0.9,
                  filter: 'blur(20px)',
                  transform: 'rotate(-15deg)'
                }}></div>
                <div style={{
                  zIndex: 1,
                  textAlign: 'center',
                  padding: '24px'
                }}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                  <p style={{ fontFamily: 'var(--font-headline)', fontSize: '2rem', color: '#ffffff', textShadow: '0 2px 10px rgba(58, 48, 42, 0.2)' }}>Terra Cloud</p>
                </div>
              </div>
              <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '8px' }}>Terra Cloud</h3>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem' }}>Automated, bulletproof container orchestration and cloud hosting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kind Words (Testimonials) */}
      <section style={{ padding: '100px 0', backgroundColor: 'var(--surface-container-low)', borderBottom: '1px solid var(--outline)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="title-section">Kind Words</h2>
            <p className="text-lead" style={{ fontSize: '1.15rem' }}>What our partners say about our sun-baked minimalism.</p>
          </div>

          <div className="grid-2">
            <div className="card" style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyBetween: 'space-between' }}>
              <span style={{ fontSize: '4rem', color: 'rgba(194, 101, 42, 0.1)', fontFamily: 'var(--font-headline)', position: 'absolute', top: '16px', left: '24px', lineHeight: 1 }}>“</span>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <p style={{ fontSize: '1.25rem', fontFamily: 'var(--font-headline)', fontStyle: 'italic', marginBottom: '28px', color: 'var(--on-surface)' }}>
                  "DevIT didn't just build our platform; they defined our digital identity. Their commitment to 'Sun-baked simplicity' made our complex product accessible and elegant."
                </p>
                <div style={{ borderTop: '1px solid var(--outline)', paddingTop: '16px' }}>
                  <p style={{ fontWeight: '600', color: 'var(--on-background)' }}>Helena Vance</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>CEO, Horizon Fintech</p>
                </div>
              </div>
            </div>

            <div className="card" style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyBetween: 'space-between' }}>
              <span style={{ fontSize: '4rem', color: 'rgba(194, 101, 42, 0.1)', fontFamily: 'var(--font-headline)', position: 'absolute', top: '16px', left: '24px', lineHeight: 1 }}>“</span>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <p style={{ fontSize: '1.25rem', fontFamily: 'var(--font-headline)', fontStyle: 'italic', marginBottom: '28px', color: 'var(--on-surface)' }}>
                  "The level of technical sophistication hidden beneath such a clean interface is remarkable. Our engineering team loves the code; our users love the experience."
                </p>
                <div style={{ borderTop: '1px solid var(--outline)', paddingTop: '16px' }}>
                  <p style={{ fontWeight: '600', color: 'var(--on-background)' }}>Marcus Thorne</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>CTO, Atlas Logistics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Call To Action */}
      <section style={{ padding: '100px 0' }}>
        <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
          <h2 className="title-section" style={{ marginBottom: '16px' }}>Let's build something lasting.</h2>
          <p className="text-lead" style={{ marginBottom: '40px', fontSize: '1.2rem' }}>
            Our waitlist for Q3 is now open. Reach out to discuss your next project or join our waitlist for regular design-engineering digests.
          </p>

          {waitlistSubmitted ? (
            <div style={{ 
              padding: '24px', 
              backgroundColor: 'var(--success-container)', 
              color: 'var(--success)', 
              borderRadius: '8px', 
              border: '1px solid var(--success)',
              display: 'inline-block'
            }}>
              <p style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                Thank you! You have been successfully added to our Q3 waitlist.
              </p>
            </div>
          ) : (
            <form onSubmit={handleWaitlistSubmit} style={{ 
              display: 'flex', 
              gap: '12px', 
              maxWidth: '520px', 
              margin: '0 auto',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required 
                value={waitlistEmail} 
                onChange={(e) => setWaitlistEmail(e.target.value)} 
                className="form-input" 
                style={{ 
                  flexGrow: 1, 
                  minWidth: '240px',
                  border: '1px solid var(--outline)',
                  borderRadius: '8px'
                }} 
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '14px 28px' }}>
                Join Q3 Waitlist
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
