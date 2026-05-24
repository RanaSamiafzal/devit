import React from 'react';

export default function Footer({ setPage }) {
  const handleNavClick = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        
        {/* Footer Top */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '2fr 1fr 1fr 1fr', 
          gap: '40px',
          alignItems: 'flex-start'
        }} className="grid-2">
          
          {/* About DevIT Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ 
              fontFamily: 'var(--font-headline)', 
              fontSize: '1.75rem', 
              fontWeight: '600' 
            }}>
              DevIT
            </h3>
            <p style={{ 
              color: 'var(--on-surface-variant)', 
              fontSize: '0.95rem', 
              lineHeight: '1.6', 
              maxWidth: '320px' 
            }}>
              Engineering beautiful SaaS ecosystems, custom Cloud server automation, and luxury brand interfaces with sun-baked simplicity.
            </p>
          </div>

          {/* Quick Links Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '700', color: 'var(--on-background)' }}>Studio</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>
              <button onClick={() => handleNavClick('landing')} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}>Home</button>
              <button onClick={() => handleNavClick('services')} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}>Services</button>
              <button onClick={() => handleNavClick('portfolio')} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}>Portfolio</button>
              <button onClick={() => handleNavClick('about')} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}>About Us</button>
            </div>
          </div>

          {/* Contact Shortcuts Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '700', color: 'var(--on-background)' }}>Directory</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>
              <button onClick={() => handleNavClick('contact')} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}>Get Quote</button>
              <a href="mailto:hello@devit.studio" style={{ color: 'inherit' }}>hello@devit.studio</a>
              <span style={{ color: 'inherit' }}>+1 (555) 234-8901</span>
              <span style={{ color: 'inherit' }}>Sedona, Arizona</span>
            </div>
          </div>

          {/* Legal Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '700', color: 'var(--on-background)' }}>Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>
              <a href="#/privacy" onClick={(e) => { e.preventDefault(); handleNavClick('privacy'); }} style={{ color: 'inherit' }}>Privacy Policy</a>
              <a href="#/terms" onClick={(e) => { e.preventDefault(); handleNavClick('terms'); }} style={{ color: 'inherit' }}>Terms of Service</a>
              <a href="#/careers" onClick={(e) => { e.preventDefault(); handleNavClick('careers'); }} style={{ color: 'inherit' }}>Careers</a>
              <a href="#/support" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }} style={{ color: 'inherit' }}>Client Support</a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Credentials */}
        <div style={{ 
          borderTop: '1px solid var(--outline)', 
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>
            © 2026 DevIT. Sun-baked simplicity in every line of code. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: 'var(--secondary)' }}>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>GitHub</a>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>LinkedIn</a>
            <span>•</span>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>Twitter</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
