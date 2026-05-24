import React from 'react';

export default function TermsOfService() {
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
        <h1 className="title-section" style={{ textAlign: 'center', marginBottom: '16px', fontSize: '3rem' }}>Terms of Service</h1>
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
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>1. Project Engagement & Scope</h2>
            <p>
              All software development, visual design, and DevOps advisory services delivered by DevIT are outlined in customized, client-specific Statements of Work (SOW). We provide fixed ballpark estimates through our digital interactive estimator, but final deliverables, precise deadlines, and integration milestones are legally set by signed bilateral contracts.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>2. Full Code Ownership & Intellectual Property</h2>
            <p>
              Unlike many web development studios that lock client products inside proprietary code licenses, DevIT believes in <strong>complete sovereign ownership</strong>:
            </p>
            <p style={{ marginTop: '12px' }}>
              Upon final milestone settlement and project sign-off, <strong>100% of all custom visual styles, database architectures, frontends, APIs, and infrastructure configuration files written for your project are fully transferred to your company.</strong> You own the repositories, and you have complete freedom to scale, host, modify, or sell your product.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>3. Quality Standards & Service Level Agreement</h2>
            <p>
              We build systems that endure. Every line of React, Node, or cloud automation script adheres to strict engineering reviews. All website and SaaS systems are engineered to achieve:
            </p>
            <ul style={{ paddingLeft: '24px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Speed:</strong> Over 90+ score target on standard Google Lighthouse tests upon initial deployment.</li>
              <li><strong>Fluidity:</strong> Responsive fluid scaling for modern mobile, tablet, and desktop screens.</li>
              <li><strong>Support:</strong> 30-day post-launch critical bug monitoring and support standard with all core build packages.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>4. Client Collaborations</h2>
            <p>
              Elite software creation requires active partnership. To keep timelines precise, clients agree to provide necessary assets (brand vectors, backend access logs, API keys, etc.) and complete scheduled design iteration review gates within agreed turnarounds.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>5. Adjustments & Scope Revisions</h2>
            <p>
              Agile development is dynamic. If your product roadmap changes during creation, we are always happy to modify active scopes. Changes outside initial contracts are evaluated transparently and priced using our standard hourly developer rates.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.75rem', color: 'var(--on-background)', marginBottom: '12px' }}>6. Governing Jurisdiction</h2>
            <p>
              Any disputes or contract understandings arising under these terms will be governed exclusively by the laws of the State of Arizona, USA, with disputes handled in Coconino County (Sedona jurisdiction).
            </p>
          </div>

          <div style={{ 
            marginTop: '24px', 
            padding: '24px', 
            backgroundColor: 'var(--surface-container-low)', 
            borderRadius: '8px',
            border: '1px solid var(--outline)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.25rem', marginBottom: '8px' }}>Ready to review a custom Statement of Work?</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--secondary)', marginBottom: '16px' }}>Let's draft a transparent contract tailored to your exact roadmap.</p>
            <a href="mailto:hello@devit.studio" className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>
              Email Contracts Lead
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
