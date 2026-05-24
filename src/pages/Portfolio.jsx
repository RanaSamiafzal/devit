import React, { useState } from 'react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Curated case studies
  const projects = [
    {
      id: 'aurelius',
      title: 'Aurelius Capital',
      category: 'saas',
      categoryLabel: 'SaaS Development',
      snippet: 'Data visualization and automated investment modeling for the modern asset manager.',
      description: 'Aurelius Capital required a ultra-low-latency web interface to display complex multi-variable economic models. We built a custom real-time canvas charting engine that handles over 50,000 active ticks per second without rendering lag, packaged in a sleek warm-minimalist aesthetic dashboard.',
      challenge: 'Rendering dense real-time financial logs in standard web frameworks without blocking main-thread interactions or draining mobile battery.',
      solution: 'Developed a Web Worker-based data ingestion buffer coupled with a hardware-accelerated HTML Canvas rendering pipeline. Designed custom light-mode variables featuring terracotta accents to reduce cognitive fatigue in traders.',
      tech: ['React.js', 'TypeScript', 'Web Workers', 'HTML Canvas', 'Node.js', 'PostgreSQL'],
      timeline: ['W1: Architectural Blueprint', 'W3: Real-time Ingestion Engine', 'W6: Canvas Chart Engine v1', 'W8: Beta Launch & Polish']
    },
    {
      id: 'lumina',
      title: 'Lumina Essentials',
      category: 'design',
      categoryLabel: 'UI/UX Design',
      snippet: 'A sleek editorial boutique store that blends warm aesthetics with high-scaling headless e-commerce.',
      description: 'Lumina is a premium direct-to-consumer lifestyle brand. We transformed their outdated Shopify theme into a high-fidelity editorial boutique utilizing headless Next.js, raising their mobile checkout conversion rate by 42%. The style uses large serif titles paired with warm beige backgrounds.',
      challenge: 'Shopify default templates were clunky, bloated, and failed to reflect the ultra-luxury, high-end feel of the physical product line.',
      solution: 'Re-engineered the entire storefront on a headless React system powered by Shopify Storefront API. Leveraged static site generation with incremental regeneration for zero-delay page navigation.',
      tech: ['Next.js / React', 'Shopify API', 'Tailored CSS', 'Framer Motion', 'Cloudflare Pages'],
      timeline: ['W1: Brand Identity & Wireframes', 'W4: Headless API Integration', 'W6: Polish Page Transitions', 'W7: Launch']
    },
    {
      id: 'solstice',
      title: 'Solstice Wellness',
      category: 'saas',
      categoryLabel: 'SaaS Development',
      snippet: 'Automated telemedicine portal prioritizing HIPAA compliance and real-time practitioner sync.',
      description: 'Solstice is a scaling health tech portal. We designed and built their secure, real-time consultation dashboard allowing video streaming, interactive charts, and live prescription updates. Built to meet stringent security standards with zero compromise on visual beauty.',
      challenge: 'Strict HIPAA data compliance requirements typically lead to clunky, institutional-looking layouts with sluggish response times.',
      solution: 'Designed an end-to-end encrypted WebRTC consultation flow. Paired it with a gorgeously warm, calming color palette to put anxious patients at ease during remote consultations.',
      tech: ['React.js', 'WebRTC', 'HIPAA Secure WebSockets', 'AWS Cognito', 'DynamoDB'],
      timeline: ['W1: Security Compliance Audit', 'W3: WebRTC Video Core', 'W6: Patient Dashboard Draft', 'W10: Secure Release']
    },
    {
      id: 'nomad',
      title: 'Nomad Hub',
      category: 'infra',
      categoryLabel: 'Cloud Infrastructure',
      snippet: 'A robust global serverless architecture hosting distributed booking engines.',
      description: 'Nomad Hub serves thousands of remote workers globally. We overhauled their legacy VM-based deployment into a serverless, multi-region API infrastructure that reduced hosting overhead costs by 68% while achieving a global average API response time of 84ms.',
      challenge: 'Legacy Docker instances hosted in single AWS regions resulted in high latency (600ms+) for remote workers browsing from Southeast Asia and Europe.',
      solution: 'Migrated API logical gateways to global Cloudflare Workers paired with distributed PostgreSQL replicas (Neon). Implemented automated Terraform-driven infrastructure scripts.',
      tech: ['Cloudflare Workers', 'Terraform', 'Neon Serverless DB', 'GitHub Actions CI/CD', 'Edge Caching'],
      timeline: ['W1: Latency Topology Mapping', 'W3: Distributed DB replication', 'W5: Serverless Migrations', 'W6: Zero-downtime Cutover']
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="fade-in">
      {/* Portfolio Hero */}
      <section style={{ padding: '100px 0 60px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <h1 className="title-section" style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Featured Craftsmanship</h1>
          <p className="text-lead" style={{ fontSize: '1.25rem' }}>
            A curated selection of digital experiences where performance meets sun-baked aesthetic precision. We build tools that resonate with human warmth.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section style={{ padding: '32px 0 64px 0', borderBottom: '1px solid var(--outline)' }}>
        <div className="container">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'saas', label: 'SaaS Development' },
              { id: 'design', label: 'UI/UX Design' },
              { id: 'infra', label: 'Cloud Infrastructure' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '30px',
                  border: '1px solid',
                  borderColor: activeFilter === tab.id ? 'var(--primary)' : 'var(--outline)',
                  backgroundColor: activeFilter === tab.id ? 'var(--primary)' : 'transparent',
                  color: activeFilter === tab.id ? 'var(--on-primary)' : 'var(--on-surface-variant)',
                  fontWeight: activeFilter === tab.id ? '600' : '400',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid list of projects */}
          <div className="grid-2" style={{ marginTop: '64px', gap: '40px' }}>
            {filteredProjects.map(proj => (
              <div 
                key={proj.id} 
                className="card" 
                onClick={() => setSelectedProject(proj)}
                style={{ 
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  padding: '32px'
                }}
              >
                {/* Visual Header inside card */}
                <div style={{
                  height: '200px',
                  backgroundColor: 'var(--surface-container-high)',
                  borderRadius: '6px',
                  border: '1px solid var(--outline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Decorative glowing gradient sphere */}
                  <div style={{
                    position: 'absolute',
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: proj.category === 'saas' 
                      ? 'radial-gradient(circle, #c2652a 0%, transparent 70%)'
                      : proj.category === 'design'
                      ? 'radial-gradient(circle, #8c3c3c 0%, transparent 70%)'
                      : 'radial-gradient(circle, #78706a 0%, transparent 70%)',
                    opacity: 0.35
                  }}></div>
                  
                  {proj.category === 'saas' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5">
                      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                      <polyline points="2 17 12 22 22 17"/>
                      <polyline points="2 12 12 17 22 12"/>
                    </svg>
                  )}
                  {proj.category === 'design' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--tertiary)" strokeWidth="1.5">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>
                      <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z"/>
                    </svg>
                  )}
                  {proj.category === 'infra' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="1.5">
                      <line x1="22" y1="12" x2="2" y2="12"/>
                      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
                      <line x1="6" y1="16" x2="6.01" y2="16"/>
                      <line x1="10" y1="16" x2="10.01" y2="16"/>
                    </svg>
                  )}
                </div>

                <div>
                  <span style={{ 
                    fontSize: '0.8rem', 
                    fontWeight: '600', 
                    color: proj.category === 'saas' ? 'var(--primary)' : proj.category === 'design' ? 'var(--tertiary)' : 'var(--secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {proj.categoryLabel}
                  </span>
                  <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-headline)', margin: '4px 0 10px 0' }}>{proj.title}</h3>
                  <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem', lineHeight: '1.6' }}>{proj.snippet}</p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto' }}>
                  {proj.tech.slice(0, 3).map((t, idx) => (
                    <span 
                      key={idx} 
                      style={{ 
                        fontSize: '0.75rem', 
                        backgroundColor: 'var(--surface-container-low)', 
                        padding: '4px 10px', 
                        borderRadius: '4px',
                        border: '1px solid var(--outline)',
                        color: 'var(--on-surface-variant)'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                  {proj.tech.length > 3 && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', paddingTop: '4px' }}>
                      +{proj.tech.length - 3} more
                    </span>
                  )}
                </div>

                <button className="btn btn-text" style={{ alignSelf: 'flex-start' }}>
                  Read Case Study &rarr;
                </button>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '64px', maxWidth: '600px', marginInline: 'auto' }}>
            <p style={{ color: 'var(--on-surface-variant)', fontStyle: 'italic', fontSize: '1.05rem' }}>
              "Whether you're starting from scratch or looking to refine an existing product, we bring the same level of care and precision to every line of code."
            </p>
          </div>
        </div>
      </section>

      {/* Case Study Drawer Slide-out Modal */}
      {selectedProject && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(58, 48, 42, 0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            justifyContent: 'flex-end',
            zIndex: 1000,
            animation: 'fadeIn 0.3s ease'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '680px',
              backgroundColor: 'var(--background)',
              height: '100%',
              overflowY: 'auto',
              padding: '48px',
              borderLeft: '1px solid var(--outline)',
              boxShadow: '-10px 0 40px rgba(58, 48, 42, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
              animation: 'slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--outline)', paddingBottom: '20px' }}>
              <div>
                <span style={{ 
                  fontSize: '0.8rem', 
                  fontWeight: '600', 
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Case Study: {selectedProject.categoryLabel}
                </span>
                <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-headline)', marginTop: '4px' }}>{selectedProject.title}</h2>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.75rem',
                  cursor: 'pointer',
                  color: 'var(--secondary)',
                  transition: 'var(--transition-fast)'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--secondary)'}
              >
                ✕
              </button>
            </div>

            {/* Overview */}
            <div>
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-body)', fontWeight: '600', marginBottom: '8px' }}>Project Overview</h3>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '1rem', lineHeight: '1.7' }}>{selectedProject.description}</p>
            </div>

            {/* Challenge & Solution Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ 
                padding: '24px', 
                backgroundColor: 'var(--surface-container-low)', 
                borderRadius: '8px',
                border: '1px solid var(--outline)'
              }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--tertiary)', marginBottom: '6px', fontFamily: 'var(--font-body)' }}>The Challenge</h4>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem', lineHeight: '1.6' }}>{selectedProject.challenge}</p>
              </div>

              <div style={{ 
                padding: '24px', 
                backgroundColor: 'var(--primary-light)', 
                borderRadius: '8px',
                border: '1px solid rgba(194, 101, 42, 0.3)'
              }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--primary)', marginBottom: '6px', fontFamily: 'var(--font-body)' }}>Our Solution</h4>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.95rem', lineHeight: '1.6' }}>{selectedProject.solution}</p>
              </div>
            </div>

            {/* Technologies Used */}
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '12px', fontFamily: 'var(--font-body)' }}>Technologies & Frameworks</h3>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {selectedProject.tech.map((t, idx) => (
                  <span 
                    key={idx} 
                    style={{ 
                      fontSize: '0.85rem', 
                      backgroundColor: 'var(--surface-container-high)', 
                      padding: '6px 14px', 
                      borderRadius: '4px',
                      border: '1px solid var(--outline)',
                      color: 'var(--on-background)'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Timeline Roadmap */}
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '16px', fontFamily: 'var(--font-body)' }}>Project Timeline & Milestones</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderLeft: '2px solid var(--primary-light)', paddingLeft: '20px', marginLeft: '8px' }}>
                {selectedProject.timeline.map((item, idx) => (
                  <div key={idx} style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute',
                      left: '-26px',
                      top: '6px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      border: '2px solid var(--background)'
                    }}></div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--on-background)', fontWeight: '500' }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Close */}
            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--outline)' }}>
              <button 
                className="btn btn-secondary" 
                style={{ width: '100%' }}
                onClick={() => setSelectedProject(null)}
              >
                Back to All Projects
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Embedded keyframe styles specifically for slideIn animation */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
