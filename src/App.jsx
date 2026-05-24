import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Careers from './pages/Careers';

export default function App() {
  const [page, setPageState] = useState('landing');

  // Sync state page with URL Hash (e.g. #/services, #/portfolio)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['landing', 'services', 'portfolio', 'about', 'contact', 'privacy', 'terms', 'careers'].includes(hash)) {
        setPageState(hash);
      } else {
        // Fallback to landing if empty or invalid
        setPageState('landing');
      }
    };

    // Listen for hash modifications
    window.addEventListener('hashchange', handleHashChange);
    
    // Check hash on initial load
    if (window.location.hash) {
      handleHashChange();
    } else {
      window.location.hash = '#/landing';
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Setter wrapper that also writes to hash
  const setPage = (newPage) => {
    setPageState(newPage);
    window.location.hash = `#/${newPage}`;
  };

  return (
    <div className="app-container">
      {/* Header */}
      <Header page={page} setPage={setPage} />

      {/* Main Page Content */}
      <main>
        {page === 'landing' && <Landing setPage={setPage} />}
        {page === 'services' && <Services setPage={setPage} />}
        {page === 'portfolio' && <Portfolio />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
        {page === 'privacy' && <PrivacyPolicy />}
        {page === 'terms' && <TermsOfService />}
        {page === 'careers' && <Careers />}
      </main>

      {/* Footer */}
      <Footer setPage={setPage} />
    </div>
  );
}
