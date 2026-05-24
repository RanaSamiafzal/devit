import React, { useState, useEffect } from 'react';

export default function Services({ setPage }) {
  // Quote Estimator State
  const [selectedServices, setSelectedServices] = useState(['saas']);
  const [projectScale, setProjectScale] = useState('medium');
  const [timeline, setTimeline] = useState(3); // in months
  const [estimatedCost, setEstimatedCost] = useState(0);

  // Service options definitions
  const servicesList = [
    { id: 'saas', name: 'Custom SaaS Development', baseCost: 15000, desc: 'Full-stack development, DB architectures, and scaling logic.' },
    { id: 'design', name: 'UI/UX Craftsmanship', baseCost: 8000, desc: 'Luxury editorial designs, user testing, and high fidelity prototypes.' },
    { id: 'cloud', name: 'Cloud Infrastructure setup', baseCost: 10000, desc: 'Zero-downtime container hosting, secure networks, and CI/CD pipelines.' },
    { id: 'consulting', name: 'IT Strategy & Advisory', baseCost: 5000, desc: 'Architectural audits, scaling blueprints, and roadmap definition.' },
  ];

  // Toggle selected service
  const toggleService = (id) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Re-calculate cost on state changes
  useEffect(() => {
    let cost = 0;
    // Sum base costs of chosen pillars
    selectedServices.forEach(sId => {
      const s = servicesList.find(opt => opt.id === sId);
      if (s) cost += s.baseCost;
    });

    // Scale multiplier
    let scaleMultiplier = 1;
    if (projectScale === 'small') scaleMultiplier = 0.75;
    if (projectScale === 'enterprise') scaleMultiplier = 1.6;
    cost *= scaleMultiplier;

    // Timeline modifier (rushed timeline increases cost, longer timeline reduces slightly)
    let timelineModifier = 1;
    if (timeline === 1) timelineModifier = 1.35; // +35% rush fee
    if (timeline === 2) timelineModifier = 1.15;
    if (timeline === 6) timelineModifier = 0.9;  // -10% volume discount
    cost *= timelineModifier;

    setEstimatedCost(Math.round(cost));
  }, [selectedServices, projectScale, timeline]);

  return (
    <div className="fade-in">
      {/* Services Hero */}
      <section style={{ padding: '100px 0 60px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h1 className="title-section" style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Our Expertise</h1>
          <p className="text-lead" style={{ fontSize: '1.25rem' }}>
            We craft bespoke digital solutions that blend sun-baked simplicity with rigorous engineering. Discover how we elevate your vision through our core pillars.
          </p>
        </div>
      </section>

      {/* Core Pillars Grid */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: '48px' }}>
            
            {/* Custom SaaS Development */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ 
                color: 'var(--primary)', 
                backgroundColor: 'var(--surface-container-high)', 
                padding: '16px', 
                borderRadius: '8px',
                border: '1px solid var(--outline)'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>Custom SaaS Development</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  From architectural blueprints to multi-tenant cloud deployments, we build scalable software ecosystems designed to grow with your ambition. We focus on clean code and resilient logic, using modern tech stacks that execute with blistering speed.
                </p>
              </div>
            </div>

            {/* IT Consulting */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ 
                color: 'var(--primary)', 
                backgroundColor: 'var(--surface-container-high)', 
                padding: '16px', 
                borderRadius: '8px',
                border: '1px solid var(--outline)'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>IT Consulting & Strategy</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  Strategic technical leadership to navigate complex digital transformations. We bridge the gap between business goals and technical feasibility, auditing legacy infrastructures, and defining optimized roadmaps that secure market dominance.
                </p>
              </div>
            </div>

            {/* UI/UX Design */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ 
                color: 'var(--primary)', 
                backgroundColor: 'var(--surface-container-high)', 
                padding: '16px', 
                borderRadius: '8px',
                border: '1px solid var(--outline)'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>
                  <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z"/>
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>UI/UX Design</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  Visual storytelling meeting functional intuition. We create interfaces that feel like a warm afternoon breeze—natural, inviting, and effortless. Generous whitespace, elegant typography hierarchy, and subtle micro-animations guide the user naturally.
                </p>
              </div>
            </div>

            {/* Cloud Infrastructure */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ 
                color: 'var(--primary)', 
                backgroundColor: 'var(--surface-container-high)', 
                padding: '16px', 
                borderRadius: '8px',
                border: '1px solid var(--outline)'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', marginBottom: '12px' }}>Cloud Infrastructure</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '16px' }}>
                  Robust, serverless, and resilient architecture designs. We manage the complexity of AWS, Azure, and Google Cloud so you can focus on building your business without worrying about server health or downtime.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✔</span> Automated CI/CD Pipelines
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✔</span> High Availability Clusters
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✔</span> Zero-Trust Networking
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✔</span> Active 24/7 Monitoring
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Project Quote Estimator Widget */}
      <section style={{ padding: '100px 0', backgroundColor: 'var(--surface-container-low)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ 
              color: 'var(--primary)', 
              fontWeight: '600', 
              textTransform: 'uppercase', 
              letterSpacing: '0.15em',
              fontSize: '0.85rem',
              display: 'block',
              marginBottom: '12px'
            }}>
              Interactive Pricing
            </span>
            <h2 className="title-section">Estimate Your Project Scope</h2>
            <p className="text-lead" style={{ maxWidth: '640px', marginInline: 'auto' }}>
              Select your pillars, scope scale, and timeline to calculate an immediate ballpark investment and technical recommendation.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '3fr 2fr', 
            gap: '40px',
            backgroundColor: 'var(--surface-container-lowest)',
            padding: '40px',
            borderRadius: '16px',
            border: '1px solid var(--outline)',
            boxShadow: 'var(--shadow-medium)'
          }} className="grid-2">
            
            {/* Form controls (Left column) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              {/* Step 1: Select Pillars */}
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.8rem', fontWeight: '700', paddingLeft: '7px' }}>1</span>
                  Select Core Pillars Needed
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {servicesList.map(s => (
                    <div 
                      key={s.id} 
                      onClick={() => toggleService(s.id)}
                      style={{ 
                        padding: '16px', 
                        borderRadius: '8px', 
                        border: '1px solid',
                        borderColor: selectedServices.includes(s.id) ? 'var(--primary)' : 'var(--outline)',
                        backgroundColor: selectedServices.includes(s.id) ? 'var(--primary-light)' : 'transparent',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px'
                      }}
                    >
                      <div>
                        <p style={{ fontWeight: '600', color: selectedServices.includes(s.id) ? 'var(--primary-hover)' : 'var(--on-background)' }}>{s.name}</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>{s.desc}</p>
                      </div>
                      <div style={{ 
                        width: '20px', 
                        height: '20px', 
                        borderRadius: '4px', 
                        border: '2px solid',
                        borderColor: selectedServices.includes(s.id) ? 'var(--primary)' : 'var(--secondary)',
                        backgroundColor: selectedServices.includes(s.id) ? 'var(--primary)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '0.75rem'
                      }}>
                        {selectedServices.includes(s.id) && '✓'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Project Scale */}
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.8rem', fontWeight: '700', paddingLeft: '7px' }}>2</span>
                  Define Project Scale
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {['small', 'medium', 'enterprise'].map((scale) => (
                    <button
                      key={scale}
                      onClick={() => setProjectScale(scale)}
                      style={{
                        padding: '12px',
                        borderRadius: '8px',
                        border: '1px solid',
                        borderColor: projectScale === scale ? 'var(--primary)' : 'var(--outline)',
                        backgroundColor: projectScale === scale ? 'var(--primary-light)' : 'transparent',
                        color: projectScale === scale ? 'var(--primary)' : 'var(--on-surface-variant)',
                        fontWeight: projectScale === scale ? '600' : '400',
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      {scale === 'small' && 'MVP / Startup'}
                      {scale === 'medium' && 'Scaling Business'}
                      {scale === 'enterprise' && 'Custom Enterprise'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Desired Timeline */}
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.8rem', fontWeight: '700', paddingLeft: '7px' }}>3</span>
                  Timeline Delivery: {timeline} {timeline === 1 ? 'Month' : 'Months'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input 
                    type="range" 
                    min="1" 
                    max="6" 
                    step="1"
                    value={timeline} 
                    onChange={(e) => setTimeline(parseInt(e.target.value))}
                    style={{ 
                      width: '100%', 
                      accentColor: 'var(--primary)',
                      cursor: 'pointer' 
                    }} 
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--secondary)' }}>
                    <span>1 Month (Rush +35%)</span>
                    <span>3 Months (Recommended)</span>
                    <span>6 Months (Discount -10%)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Price Output & Recommendation (Right column) */}
            <div style={{ 
              backgroundColor: 'var(--surface-container-low)', 
              borderRadius: '12px', 
              padding: '32px',
              border: '1px solid var(--outline)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%'
            }}>
              <div>
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--secondary)' }}>Ballpark Estimate</span>
                <p style={{ 
                  fontSize: '3.25rem', 
                  fontFamily: 'var(--font-headline)', 
                  color: 'var(--primary)', 
                  fontWeight: '500', 
                  margin: '8px 0 16px 0',
                  lineHeight: '1'
                }}>
                  ${estimatedCost.toLocaleString()}
                </p>
                <div style={{ borderTop: '1px solid var(--outline)', paddingTop: '16px', marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '8px', color: 'var(--on-background)', fontFamily: 'var(--font-body)' }}>Recommendation</h4>
                  <ul style={{ paddingLeft: '16px', fontSize: '0.9rem', color: 'var(--on-surface-variant)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedServices.includes('saas') && <li>React/Node.js architecture tailored to high volume traffic</li>}
                    {selectedServices.includes('design') && <li>Fully custom Sahara UI Kit built directly in React components</li>}
                    {selectedServices.includes('cloud') && <li>Docker-based AWS ECS / Terraform automation setup</li>}
                    {timeline <= 2 && <li style={{ color: 'var(--tertiary)' }}>Accelerated Agile sprints to meet tight target date</li>}
                    {projectScale === 'enterprise' && <li>High availability clusters & active multi-region fallback setup</li>}
                  </ul>
                </div>
              </div>

              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontStyle: 'italic', marginBottom: '16px' }}>
                  *Ballpark estimate based on standard industry scales. Final scope requires technical review.
                </p>
                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%' }}
                  onClick={() => setPage('contact')}
                >
                  Request Formal Proposal
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
