import React, { useState } from 'react';

export default function Header({ page, setPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    setPage(id);
    setMobileMenuOpen(false);
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
        
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('landing')} 
          style={{ 
            fontFamily: 'var(--font-headline)', 
            fontSize: '1.85rem', 
            fontWeight: '600', 
            letterSpacing: '-0.02em', 
            color: 'var(--on-background)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>DevIT</span>
          <span style={{ 
            fontSize: '0.45rem', 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '2px 6px', 
            borderRadius: '4px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            verticalAlign: 'middle',
            fontWeight: 'bold',
            fontFamily: 'var(--font-body)'
          }}>STUDIO</span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="nav-links">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${page === item.id ? 'active' : ''}`}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)'
              }}
            >
              {item.label}
            </button>
          ))}
          <button 
            className="btn btn-primary" 
            style={{ padding: '8px 18px', fontSize: '0.85rem' }}
            onClick={() => handleNavClick('contact')}
          >
            Get in Touch
          </button>
        </nav>

        {/* Hamburger Toggle (Mobile Only) */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'none',
            flexDirection: 'column',
            gap: '6px',
            padding: '4px',
            zIndex: 110
          }}
          className="mobile-toggle"
        >
          <span style={{ 
            width: '24px', 
            height: '2px', 
            backgroundColor: 'var(--on-background)',
            transition: 'var(--transition-fast)',
            transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none'
          }}></span>
          <span style={{ 
            width: '24px', 
            height: '2px', 
            backgroundColor: 'var(--on-background)',
            transition: 'var(--transition-fast)',
            opacity: mobileMenuOpen ? 0 : 1
          }}></span>
          <span style={{ 
            width: '24px', 
            height: '2px', 
            backgroundColor: 'var(--on-background)',
            transition: 'var(--transition-fast)',
            transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none'
          }}></span>
        </button>

        {/* Mobile Dropdown Nav Menu */}
        {mobileMenuOpen && (
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--background)',
              padding: '100px 32px 32px 32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              zIndex: 105,
              animation: 'fadeIn 0.3s ease'
            }}
          >
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.75rem',
                  fontFamily: 'var(--font-headline)',
                  color: page === item.id ? 'var(--primary)' : 'var(--on-background)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '8px 0',
                  borderBottom: '1px solid var(--outline)'
                }}
              >
                {item.label}
              </button>
            ))}
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '16px', fontSize: '1.1rem', marginTop: '16px' }}
              onClick={() => handleNavClick('contact')}
            >
              Get in Touch
            </button>
          </div>
        )}

      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
