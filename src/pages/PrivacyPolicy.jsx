import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="fade-in" style={{ padding: '80px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <span style={{ 
          color: 'var(--primary)', 
          fontWeight: '600', 
          textTransform: 'uppercase', 
          letterSpacing: '0.15em',
          fontSize: '0.85rem',
          display: 'block',
          marginBottom: '16px',
          textAlign: 'center'
        }}>
          Legal Directory
        </span>
        <h1 className="title-section" style={{ textAlign: 'center', marginBottom: '16px', fontSize: '3rem' }}>Privacy Policy</h1>
        <p style={{ 
          textAlign: 'center', 
          color: 'var(--secondary)', 
          fontSize: '0.95rem', 
          fontStyle: 'italic',
          marginBottom: '48px',
          borderBottom: '1px solid var(--outline)',
          paddingBottom: '24px'
        }}>
          Effective Date: May 18, 2026
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', color: 'var(--on-surface-variant)', fontSize: '1.05rem', lineHeight: '1.8' }}>
          
          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>1. Radical Data Transparency</h2>
            <p>
              At DevIT, we build digital ecosystems on the foundations of trust, craftsmanship, and integrity. We believe you own your data. We do not engage in surveillance capitalism, we do not deploy complex tracking networks, and we never sell, lease, or distribute your information to advertising exchanges.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>2. Data We Collect</h2>
            <p>
              We only collect data that you voluntarily provide to us when initiating a conversation or designing a project brief:
            </p>
            <ul style={{ paddingLeft: '24px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Contact Info:</strong> Name, email address, phone number, and organization name when submitting a brief.</li>
              <li><strong>Brief Details:</strong> Project scopes, timelines, budgets, and engineering descriptions submitted through our estimators.</li>
              <li><strong>Waitlist Log:</strong> Email coordinates explicitly submitted to join our Q3 design-engineering digests.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>3. Purpose & Retention</h2>
            <p>
              We leverage your coordinates strictly to analyze your technical requirements and respond with architectural proposals. 
            </p>
            <p style={{ marginTop: '12px' }}>
              If you join our Q3 waitlist, you will receive concise, curated technical insights written directly by Julian Thorne or Elena Moretti. You may opt-out instantly at any time with a single click.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>4. Hosting & Security Infrastructure</h2>
            <p>
              All customer brief coordinates are encrypted in transit via TLS 1.3 and stored utilizing serverless encrypted tables with strict IAM credential controls. Our container pipelines adhere strictly to OWASP Top 10 guidelines.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>5. Your Sovereign Data Rights</h2>
            <p>
              You maintain complete authority over your information. At any point, you can email <strong>hello@devit.studio</strong> to request:
            </p>
            <ul style={{ paddingLeft: '24px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>A complete report of all client details logged in our systems.</li>
              <li>Immediate, permanent purging of your emails, briefs, and waitlist registration coordinates from our active tables.</li>
            </ul>
          </div>

          <div style={{ 
            marginTop: '24px', 
            padding: '24px', 
            backgroundColor: 'var(--surface-container-low)', 
            borderRadius: '8px',
            border: '1px solid var(--outline)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.25rem', marginBottom: '8px' }}>Have questions about our data practices?</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--secondary)', marginBottom: '16px' }}>We are always happy to discuss security details directly.</p>
            <a href="mailto:hello@devit.studio" className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>
              Contact Privacy Lead
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
