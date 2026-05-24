import React, { useState } from 'react';

export default function Careers() {
  const [activeJob, setActiveJob] = useState(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    portfolio: '',
    pitch: ''
  });

  const jobs = [
    {
      id: 'react-architect',
      title: 'Senior React & UX Architect',
      type: 'Full-time / Remote',
      compensation: '$130k - $160k + Equity',
      summary: 'Craft high-fidelity visual interfaces and custom micro-frontend architectures with pristine aesthetics.',
      requirements: [
        '5+ years of production experience in React, modern bundlers (Vite/Webpack), and state orchestrators.',
        'Obsessive attention to design details, custom CSS animations, micro-interactions, and layout balance.',
        'Experience integrating real-time canvas tools, WebRTC streaming, or WebGL environments is a major plus.'
      ]
    },
    {
      id: 'cloud-engineer',
      title: 'Cloud Infrastructure & Kubernetes Engineer',
      type: 'Full-time / Remote',
      compensation: '$140k - $170k + Equity',
      summary: 'Architect highly resilient distributed backends, zero-downtime container pipelines, and custom security compliance.',
      requirements: [
        'Expertise in Terraform/OpenTofu, Docker, and multi-tenant Kubernetes configurations.',
        'Production experience with high-load AWS, GCP, or bare-metal server cluster automations.',
        'Strong background in network routing, SSL/TLS handshakes, OWASP container security, and database replication.'
      ]
    },
    {
      id: 'strategy-lead',
      title: 'Product Strategy Lead',
      type: 'Contract or Full-time',
      compensation: 'Competitive / Retainer structure',
      summary: 'Bridge technical feasibility with client business objectives. Guide architectural roadmap prioritization.',
      requirements: [
        '6+ years of digital product management, startup consulting, or technical advisory experience.',
        'Ability to break down complex architectural features into clear developer milestone roadmaps.',
        'Exceptional communication skills, comfortable presenting clean dashboards directly to startup founders and CEOs.'
      ]
    }
  ];

  const handleApplyClick = (job) => {
    setActiveJob(job);
    setApplicationSubmitted(false);
    setFormData({ name: '', email: '', portfolio: '', pitch: '' });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim()) {
      setApplicationSubmitted(true);
    }
  };

  return (
    <div className="fade-in">
      {/* Careers Hero */}
      <section style={{ padding: '100px 0 60px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <span style={{ 
            color: 'var(--primary)', 
            fontWeight: '600', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em',
            fontSize: '0.85rem',
            display: 'block',
            marginBottom: '16px'
          }}>
            Join the Collective
          </span>
          <h1 className="title-section" style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Build the Quiet Web</h1>
          <p className="text-lead" style={{ fontSize: '1.25rem' }}>
            We look for digital artisans who value absolute code quality, aesthetic balance, and deep focus. Join our 100% remote global studio.
          </p>
        </div>
      </section>

      {/* Main Core Values Grid */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--outline)', backgroundColor: 'var(--surface-container-low)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 className="title-section" style={{ fontSize: '2rem' }}>How We Operate</h2>
            <p className="text-lead" style={{ fontSize: '1.05rem' }}>A quiet workspace engineered for long-term health and creativity.</p>
          </div>

          <div className="grid-3">
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.35rem', marginBottom: '12px' }}>Deep Work Philosophy</h3>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem' }}>
                We hate useless meetings. We schedule only one 15-minute weekly alignment. The rest of the week is dedicated entirely to pure, uninterrupted deep work.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.35rem', marginBottom: '12px' }}>Asynchronous Autonomy</h3>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem' }}>
                Work wherever and whenever you are most creative. We measure performance by the elegance of your deliverables and commits, not by the hours you sit at your keyboard.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: '1.35rem', marginBottom: '12px' }}>Fair Compensation</h3>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem' }}>
                We pay at the top tier of international standard remote rates. Every artisan is also rewarded with profit-sharing distributions on completed SOW milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Active Roles */}
      <section style={{ padding: '100px 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 className="title-section">Available Positions</h2>
            <p className="text-lead" style={{ fontSize: '1.1rem' }}>Find your next engineering or design challenge.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {jobs.map(job => (
              <div 
                key={job.id} 
                className="card"
                style={{ 
                  padding: '32px', 
                  display: 'grid', 
                  gridTemplateColumns: '3fr 1fr', 
                  gap: '24px', 
                  alignItems: 'center',
                  borderColor: activeJob?.id === job.id ? 'var(--primary)' : 'var(--outline)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.45rem', fontFamily: 'var(--font-headline)' }}>{job.title}</h3>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      backgroundColor: 'var(--surface-container-high)', 
                      padding: '3px 8px', 
                      borderRadius: '4px',
                      color: 'var(--primary)',
                      fontWeight: '600'
                    }}>{job.type}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', fontWeight: '600', marginBottom: '12px' }}>
                    Est. Compensation: {job.compensation}
                  </p>
                  <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {job.summary}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <button className="btn btn-primary" onClick={() => handleApplyClick(job)}>
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Apply Form Modal Backdrop */}
          {activeJob && (
            <div style={{ 
              marginTop: '48px', 
              padding: '40px', 
              backgroundColor: 'var(--surface-container-high)', 
              borderRadius: '12px',
              border: '1px solid var(--outline)',
              animation: 'fadeIn 0.3s ease'
            }}>
              
              {!applicationSubmitted ? (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Apply For Position</span>
                    <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '8px' }}>{activeJob.title}</h3>
                    <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>Please fill out the form below. Elena or Julian will review your files directly.</p>
                  </div>

                  <div style={{ borderLeft: '2px solid var(--outline)', paddingLeft: '16px', margin: '8px 0', fontSize: '0.9rem', color: 'var(--on-surface-variant)' }}>
                    <h4 style={{ fontWeight: '600', color: 'var(--on-background)', marginBottom: '6px' }}>Core Requirements:</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '16px' }}>
                      {activeJob.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid-2" style={{ gap: '20px' }}>
                    <div className="form-group">
                      <label className="form-label">Your Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Alex Rivera" 
                        className="form-input" 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input 
                        type="email" 
                        name="email" 
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. alex@rivera.dev" 
                        className="form-input" 
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Portfolio or GitHub Link</label>
                    <input 
                      type="url" 
                      name="portfolio" 
                      required
                      value={formData.portfolio}
                      onChange={handleInputChange}
                      placeholder="e.g. https://github.com/arivera" 
                      className="form-input" 
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Why do you want to build simple, quiet software with DevIT?</label>
                    <textarea 
                      name="pitch" 
                      required
                      value={formData.pitch}
                      onChange={handleInputChange}
                      placeholder="Share a brief story of a project you simplified, or why you align with desert essentialism..." 
                      className="form-textarea"
                    ></textarea>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setActiveJob(null)}>
                      Cancel Application
                    </button>
                    <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>
                      Submit Application
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '50%', 
                    backgroundColor: 'var(--success-container)', 
                    color: 'var(--success)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: '1px solid var(--success)'
                  }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  
                  <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)' }}>Application Submitted!</h3>
                  <p style={{ color: 'var(--on-surface-variant)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                    Thank you, <strong>{formData.name}</strong>. We have successfully logged your portfolio (<strong>{formData.portfolio}</strong>) for the <strong>{activeJob.title}</strong> role.
                  </p>
                  
                  <p style={{ color: 'var(--secondary)', fontSize: '0.85rem', fontStyle: 'italic', borderTop: '1px solid var(--outline)', paddingTop: '16px', width: '100%' }}>
                    Elena Moretti will review your application details and reach out within 5-7 business hours if your portfolio matches our guidelines.
                  </p>

                  <button 
                    className="btn btn-secondary" 
                    style={{ marginTop: '16px', width: '100%' }}
                    onClick={() => setActiveJob(null)}
                  >
                    Close Application Spotlight
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      </section>
    </div>
  );
}
