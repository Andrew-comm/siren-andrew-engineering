import { useState } from 'react'
import '../styles/components.css'

const Services = () => {
  const [selectedService, setSelectedService] = useState('infrastructure')

  const services = {
    infrastructure: {
      title: 'Infrastructure Supervision',
      icon: '🏗️',
      description: 'Comprehensive project supervision and management for major infrastructure projects.',
      features: [
        'Project Planning & Scheduling',
        'Quality Control & Assurance',
        'Contract Administration',
        'Safety Management',
        'Progress Monitoring & Reporting',
        'Stakeholder Coordination'
      ],
      deliverables: [
        'Monthly Progress Reports',
        'Quality Control Documentation',
        'Safety Compliance Records',
        'Financial Tracking Reports',
        'Project Completion Certificates'
      ],
      projects: 'KES 493M Ketut-Mokoro Irrigation Project, Kerio Valley Road Infrastructure',
      standards: 'ISO 9001:2015, ISO 45001:2018, PMI Standards'
    },
    design: {
      title: 'Design Services',
      icon: '📐',
      description: 'Complete architectural and structural design services from concept to construction documents.',
      features: [
        'Architectural Design & 3D Modeling',
        'Structural Analysis & Design',
        'BIM Implementation',
        'Construction Documentation',
        'Tender Document Preparation',
        'Design Coordination'
      ],
      deliverables: [
        'Complete Design Drawings',
        'Structural Calculations',
        'BIM Models',
        'Specification Documents',
        'Construction Details'
      ],
      software: 'ArchiCAD, ProtaStructure, AutoCAD, Revit, ETABS',
      standards: 'Eurocodes, BS Standards, Kenyan Building Codes'
    },
    risk: {
      title: 'Risk Engineering',
      icon: '⚠️',
      description: 'Geotechnical and risk assessment services for challenging terrains and high-risk projects.',
      features: [
        'Geotechnical Investigations',
        'Slope Stability Analysis',
        'Seismic Risk Assessment',
        'Landslide Mitigation Design',
        'Risk Management Planning',
        'Emergency Response Planning'
      ],
      deliverables: [
        'Geotechnical Reports',
        'Risk Assessment Reports',
        'Mitigation Design Drawings',
        'Monitoring Plans',
        'Emergency Procedures'
      ],
      expertise: 'Kerio Valley Topography, Seismic Zones, High-Risk Terrains',
      standards: 'Eurocode 7, BS 5930, ASTM Standards'
    }
  }

  const service = services[selectedService]

  return (
    <div className="services-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Professional Services</h1>
            <p className="hero-description">
              Comprehensive engineering services delivering excellence in infrastructure, design, and risk management.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-navigation">
            {Object.entries(services).map(([key, { title, icon }]) => (
              <button
                key={key}
                className={`service-nav-btn ${selectedService === key ? 'active' : ''}`}
                onClick={() => setSelectedService(key)}
              >
                <span className="nav-icon">{icon}</span>
                <span className="nav-title">{title}</span>
              </button>
            ))}
          </div>

          <div className="service-details">
            <div className="service-header">
              <div className="service-icon-large">{service.icon}</div>
              <div className="service-title">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
            </div>

            <div className="service-content">
              <div className="service-section">
                <h3>Key Features</h3>
                <ul className="features-list">
                  {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="service-section">
                <h3>Deliverables</h3>
                <ul className="deliverables-list">
                  {service.deliverables.map((deliverable, index) => (
                    <li key={index}>{deliverable}</li>
                  ))}
                </ul>
              </div>

              <div className="service-section">
                <h3>Technical Specifications</h3>
                <div className="specifications">
                  {service.projects && (
                    <div className="spec-item">
                      <strong>Major Projects:</strong>
                      <p>{service.projects}</p>
                    </div>
                  )}
                  {service.software && (
                    <div className="spec-item">
                      <strong>Software:</strong>
                      <p>{service.software}</p>
                    </div>
                  )}
                  {service.expertise && (
                    <div className="spec-item">
                      <strong>Specialized Expertise:</strong>
                      <p>{service.expertise}</p>
                    </div>
                  )}
                  <div className="spec-item">
                    <strong>Standards Compliance:</strong>
                    <p>{service.standards}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="service-cta">
              <h3>Ready to Start Your Project?</h3>
              <p>Contact us for a detailed proposal and consultation.</p>
              <button className="btn btn-large">Request Quote</button>
              <button className="btn btn-large btn-primary">Schedule Consultation</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2>Why Choose Our Services?</h2>
          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="advantage-icon">🏆</div>
              <h3>Proven Expertise</h3>
              <p>15+ years experience in major infrastructure projects with successful completion records.</p>
            </div>
            
            <div className="advantage-card">
              <div className="advantage-icon">📋</div>
              <h3>Quality Assurance</h3>
              <p>Rigorous quality control processes ensuring compliance with international standards.</p>
            </div>
            
            <div className="advantage-card">
              <div className="advantage-icon">⚡</div>
              <h3>Timely Delivery</h3>
              <p>Efficient project management ensuring timely completion within budget constraints.</p>
            </div>
            
            <div className="advantage-card">
              <div className="advantage-icon">🤝</div>
              <h3>Client Collaboration</h3>
              <p>Transparent communication and collaborative approach throughout project lifecycle.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="testimonials">
            <h2>Client Testimonials</h2>
            <div className="testimonial-cards">
              <div className="testimonial-card">
                <p>"Professional, reliable, and highly competent. The Ketut-Mokoro project was delivered on time and exceeded quality expectations."</p>
                <div className="testimonial-author">
                  <strong>Ministry of Water</strong>
                  <span>Government Client</span>
                </div>
              </div>
              
              <div className="testimonial-card">
                <p>"Exceptional design work and attention to detail. Our commercial complex was both aesthetically pleasing and structurally sound."</p>
                <div className="testimonial-author">
                  <strong>Prime Properties Ltd</strong>
                  <span>Private Developer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <style jsx>{`
        .services-navigation {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        
        @media (min-width: 768px) {
          .services-navigation {
            flex-direction: row;
          }
        }
        
        .service-nav-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: none;
          border: 2px solid var(--neutral-gray);
          border-radius: var(--border-radius);
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
        }
        
        .service-nav-btn.active {
          background-color: var(--primary-color);
          color: var(--neutral-white);
          border-color: var(--primary-color);
        }
        
        .nav-icon {
          font-size: 2rem;
        }
        
        .service-header {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin-bottom: 3rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid var(--neutral-gray);
        }
        
        .service-icon-large {
          font-size: 4rem;
        }
        
        .service-title h2 {
          margin-bottom: 0.5rem;
        }
        
        .service-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        @media (min-width: 992px) {
          .service-content {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .service-section h3 {
          margin-bottom: 1rem;
          color: var(--primary-color);
        }
        
        .features-list,
        .deliverables-list {
          list-style: none;
          padding-left: 1rem;
        }
        
        .features-list li,
        .deliverables-list li {
          padding: 0.5rem 0;
          position: relative;
        }
        
        .features-list li::before {
          content: '✓';
          position: absolute;
          left: -1rem;
          color: var(--accent-color);
          font-weight: bold;
        }
        
        .deliverables-list li::before {
          content: '📄';
          position: absolute;
          left: -1rem;
        }
        
        .specifications {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .spec-item {
          background-color: var(--neutral-light);
          padding: 1rem;
          border-radius: var(--border-radius);
        }
        
        .spec-item strong {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--primary-color);
        }
        
        .service-cta {
          text-align: center;
          padding: 3rem;
          background-color: var(--neutral-light);
          border-radius: var(--border-radius-lg);
        }
        
        .service-cta h3 {
          margin-bottom: 1rem;
        }
        
        .service-cta p {
          margin-bottom: 2rem;
          opacity: 0.8;
        }
        
        .advantages-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-top: 3rem;
        }
        
        @media (min-width: 768px) {
          .advantages-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1024px) {
          .advantages-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        .advantage-card {
          text-align: center;
          padding: 2rem;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: var(--border-radius-lg);
        }
        
        .advantage-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .testimonial-cards {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-top: 3rem;
        }
        
        @media (min-width: 768px) {
          .testimonial-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        .testimonial-card {
          background-color: var(--neutral-white);
          padding: 2rem;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-light);
          position: relative;
        }
        
        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: 1rem;
          left: 1rem;
          font-size: 3rem;
          color: var(--accent-color);
          opacity: 0.3;
        }
        
        .testimonial-card p {
          font-style: italic;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }
        
        .testimonial-author {
          display: flex;
          flex-direction: column;
        }
        
        .testimonial-author span {
          font-size: 0.9rem;
          opacity: 0.7;
        }
      `}</style>
    </div>
  )
}

export default Services