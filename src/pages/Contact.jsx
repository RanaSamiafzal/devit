import React, { useState } from 'react';

export default function Contact() {
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'saas',
    budget: '25k-50k',
    details: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (formStep === 1) {
      if (formData.name.trim() && formData.email.trim()) {
        setFormStep(2);
      }
    }
  };

  const handlePrevStep = () => {
    setFormStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.details.trim()) {
      // Complete brief submission
      setFormStep(3);
    }
  };

  return (
    <div className="fade-in">
      {/* Contact Hero */}
      <section style={{ padding: '100px 0 60px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h1 className="title-section" style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Let's Build Something Together</h1>
          <p className="text-lead" style={{ fontSize: '1.25rem' }}>
            We bridge the gap between complex engineering and human-centered design. Reach out to start a conversation about your next digital venture.
          </p>
        </div>
      </section>

      {/* Grid: Details & Form */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '64px', alignItems: 'flex-start' }}>
            
            {/* Contact Details (Left side) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div>
                <h2 style={{ fontSize: '2.25rem', fontFamily: 'var(--font-headline)', marginBottom: '24px' }}>Studio Directory</h2>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '32px' }}>
                  If you prefer direct communication, feel free to call our studio, drop an email, or arrange an in-person meeting in beautiful Sedona, Arizona.
                </p>
              </div>

              {/* Email Card */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ 
                  color: 'var(--primary)', 
                  backgroundColor: 'var(--surface-container-high)', 
                  padding: '12px', 
                  borderRadius: '8px',
                  border: '1px solid var(--outline)'
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '6px', fontFamily: 'var(--font-body)' }}>Email Inquiries</h4>
                  <p style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: '500' }}>hello@devit.studio</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>support@devit.studio</p>
                </div>
              </div>

              {/* Phone Card */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ 
                  color: 'var(--primary)', 
                  backgroundColor: 'var(--surface-container-high)', 
                  padding: '12px', 
                  borderRadius: '8px',
                  border: '1px solid var(--outline)'
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '6px', fontFamily: 'var(--font-body)' }}>Call Our Studio</h4>
                  <p style={{ fontSize: '1.05rem', color: 'var(--on-background)', fontWeight: '500' }}>+1 (555) 234-8901</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Mon-Fri, 9am - 6pm MST</p>
                </div>
              </div>

              {/* Address Card */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ 
                  color: 'var(--primary)', 
                  backgroundColor: 'var(--surface-container-high)', 
                  padding: '12px', 
                  borderRadius: '8px',
                  border: '1px solid var(--outline)'
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '6px', fontFamily: 'var(--font-body)' }}>Studio Headquarters</h4>
                  <p style={{ fontSize: '1.05rem', color: 'var(--on-background)', lineHeight: '1.5' }}>
                    742 Terracotta Ridge,<br />
                    Sedona, Arizona 86336
                  </p>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    style={{ 
                      fontSize: '0.9rem', 
                      color: 'var(--primary)', 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '4px',
                      marginTop: '6px',
                      textDecoration: 'underline'
                    }}
                  >
                    View on Google Maps ↗
                  </a>
                </div>
              </div>

            </div>

            {/* Interactive Multi-step Project Brief Form (Right side) */}
            <div style={{ 
              backgroundColor: 'var(--surface-container-low)', 
              padding: '40px', 
              borderRadius: '12px', 
              border: '1px solid var(--outline)',
              boxShadow: 'var(--shadow-soft)'
            }}>
              
              {/* Form Step Indicators */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px', borderBottom: '1px solid var(--outline)', paddingBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ 
                    width: '24px', 
                    height: '24px', 
                    borderRadius: '50%', 
                    backgroundColor: formStep >= 1 ? 'var(--primary)' : 'var(--outline)',
                    color: formStep >= 1 ? 'white' : 'var(--secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>1</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: formStep === 1 ? '600' : '400' }}>Brief Info</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ 
                    width: '24px', 
                    height: '24px', 
                    borderRadius: '50%', 
                    backgroundColor: formStep >= 2 ? 'var(--primary)' : 'var(--outline)',
                    color: formStep >= 2 ? 'white' : 'var(--secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>2</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: formStep === 2 ? '600' : '400' }}>Project Scope</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ 
                    width: '24px', 
                    height: '24px', 
                    borderRadius: '50%', 
                    backgroundColor: formStep >= 3 ? 'var(--success)' : 'var(--outline)',
                    color: formStep >= 3 ? 'white' : 'var(--secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>✓</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: formStep === 3 ? '600' : '400' }}>Submit</span>
                </div>
              </div>

              {/* Step 1 Form */}
              {formStep === 1 && (
                <form onSubmit={handleNextStep} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)', marginBottom: '8px' }}>Who are you?</h3>
                  
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe" 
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
                      onChange={handleChange}
                      placeholder="e.g. john@company.com" 
                      className="form-input" 
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Organization / Company Name</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Acme Corp" 
                      className="form-input" 
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ marginTop: '12px' }}>
                    Continue to Scope &rarr;
                  </button>
                </form>
              )}

              {/* Step 2 Form */}
              {formStep === 2 && (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-headline)', marginBottom: '8px' }}>Project Details</h3>

                  <div className="form-group">
                    <label className="form-label">Primary Pillar Needed</label>
                    <select 
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="saas">Custom SaaS Development</option>
                      <option value="design">UI/UX Design Craftsmanship</option>
                      <option value="infra">Cloud Infrastructure Setup</option>
                      <option value="consulting">IT Strategy & Advisory</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Estimated Budget Pool</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {[
                        { val: '10k-25k', lbl: '$10k - $25k' },
                        { val: '25k-50k', lbl: '$25k - $50k' },
                        { val: '50k-100k', lbl: '$50k - $100k' },
                        { val: '100k+', lbl: '$100k+' }
                      ].map(item => (
                        <label 
                          key={item.val}
                          style={{
                            padding: '10px',
                            border: '1px solid',
                            borderColor: formData.budget === item.val ? 'var(--primary)' : 'var(--outline)',
                            backgroundColor: formData.budget === item.val ? 'var(--primary-light)' : 'transparent',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.85rem',
                            fontWeight: formData.budget === item.val ? '600' : '400',
                            color: formData.budget === item.val ? 'var(--primary)' : 'var(--on-surface-variant)'
                          }}
                        >
                          <input 
                            type="radio" 
                            name="budget" 
                            value={item.val} 
                            checked={formData.budget === item.val}
                            onChange={handleChange}
                            style={{ display: 'none' }}
                          />
                          {item.lbl}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Scope Description</label>
                    <textarea 
                      name="details"
                      required
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Please outline your objectives, core features needed, and any timeline constraints..." 
                      className="form-textarea"
                    ></textarea>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                    <button type="button" className="btn btn-secondary" onClick={handlePrevStep} style={{ flexGrow: 1 }}>
                      Back
                    </button>
                    <button type="submit" className="btn btn-primary" style={{ flexGrow: 2 }}>
                      Submit Project Brief
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3 Form - Submission Complete */}
              {formStep === 3 && (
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
                  
                  <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)' }}>Project Brief Received!</h3>
                  
                  <p style={{ color: 'var(--on-surface-variant)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                    Thank you, <strong>{formData.name}</strong>. We have successfully cataloged your brief for a <strong>{formData.projectType.toUpperCase()}</strong> project (Budget pool: {formData.budget}).
                  </p>
                  
                  <p style={{ color: 'var(--secondary)', fontSize: '0.85rem', fontStyle: 'italic', borderTop: '1px solid var(--outline)', paddingTop: '16px', width: '100%' }}>
                    Julian Thorne or Sarah Jenkins will review your requirements and reach out within 24 business hours at {formData.email}.
                  </p>

                  <button 
                    className="btn btn-secondary" 
                    style={{ marginTop: '16px', width: '100%' }}
                    onClick={() => {
                      setFormStep(1);
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        projectType: 'saas',
                        budget: '25k-50k',
                        details: ''
                      });
                    }}
                  >
                    Submit Another Brief
                  </button>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
