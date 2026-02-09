import { useState } from 'react'
import ProjectMap from '../components/ProjectMap'
import '../styles/components.css'

const Infrastructure = () => {
  const [selectedProject, setSelectedProject] = useState('ketut-mokoro')

  const projects = {
    'ketut-mokoro': {
      title: 'Ketut-Mokoro Irrigation Project',
      budget: 'KES 493M',
      duration: '2022 - 2025',
      location: 'Elgeyo Marakwet County',
      description: 'A major government irrigation project designed to enhance agricultural productivity through sustainable water management.',
      components: [
        'Intake Weir (Capacity: 5,000 m³/day)',
        'Sedimentation Basin (Treatment: 4,500 m³/day)',
        'Conveyance Pipeline (Length: 15.2 km)',
        'Distribution Network (Serves: 2,500 hectares)',
        'Pumping Station (Power: 150 kW)'
      ],
      achievements: [
        'Reduced water losses by 40% through optimized design',
        'Increased agricultural coverage by 2,000 hectares',
        'Created 150+ local employment opportunities',
        'Implemented community-based water management system'
      ]
    },
    'kerio-valley': {
      title: 'Kerio Valley Road Infrastructure',
      budget: 'KES 210M',
      duration: '2021 - 2023',
      location: 'Kerio Valley Escarpment',
      description: 'Road construction and slope stabilization project in challenging terrain.',
      components: [
        'Road Construction (Length: 18.5 km)',
        'Retaining Walls (Total: 850 linear meters)',
        'Drainage Systems (Capacity: 100-year flood)',
        'Slope Stabilization (Area: 12,000 m²)'
      ],
      achievements: [
        'Reduced travel time by 60%',
        'Improved access for 5,000+ residents',
        'Zero accidents during construction',
        'Integrated local materials and labor'
      ]
    }
  }

  const project = projects[selectedProject]

  return (
    <div className="infrastructure-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Infrastructure Projects</h1>
            <p className="hero-description">
              Major engineering projects demonstrating technical expertise and innovation in challenging environments.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="project-selector">
            <button 
              className={`project-tab ${selectedProject === 'ketut-mokoro' ? 'active' : ''}`}
              onClick={() => setSelectedProject('ketut-mokoro')}
            >
              Ketut-Mokoro Irrigation
            </button>
            <button 
              className={`project-tab ${selectedProject === 'kerio-valley' ? 'active' : ''}`}
              onClick={() => setSelectedProject('kerio-valley')}
            >
              Kerio Valley Roads
            </button>
          </div>

          <div className="project-details">
            <div className="project-header">
              <h2>{project.title}</h2>
              <div className="project-meta">
                <span className="meta-item">
                  <strong>Budget:</strong> {project.budget}
                </span>
                <span className="meta-item">
                  <strong>Duration:</strong> {project.duration}
                </span>
                <span className="meta-item">
                  <strong>Location:</strong> {project.location}
                </span>
              </div>
            </div>

            <div className="project-content">
              <div className="project-description">
                <h3>Project Overview</h3>
                <p>{project.description}</p>
              </div>

              <div className="project-components">
                <h3>Key Components</h3>
                <ul className="component-list">
                  {project.components.map((component, index) => (
                    <li key={index}>{component}</li>
                  ))}
                </ul>
              </div>

              <div className="project-achievements">
                <h3>Key Achievements</h3>
                <ul className="achievement-list">
                  {project.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2>Project Map & Location</h2>
          <ProjectMap />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Technical Documentation</h2>
          <div className="document-grid">
            <div className="document-card">
              <div className="document-icon">📋</div>
              <h4>Design Specifications</h4>
              <p>Complete technical specifications and design parameters</p>
              <button className="btn">View PDF</button>
            </div>
            
            <div className="document-card">
              <div className="document-icon">📊</div>
              <h4>Progress Reports</h4>
              <p>Monthly progress reports and site documentation</p>
              <button className="btn">View Reports</button>
            </div>
            
            <div className="document-card">
              <div className="document-icon">🖼️</div>
              <h4>Photo Gallery</h4>
              <p>Construction progress photos and site documentation</p>
              <button className="btn">View Gallery</button>
            </div>
          </div>
        </div>
      </section>
      
      <style jsx>{`
        .project-selector {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        
        .project-tab {
          padding: 1rem 2rem;
          background: none;
          border: 2px solid var(--neutral-gray);
          border-radius: var(--border-radius);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .project-tab.active {
          background-color: var(--primary-color);
          color: var(--neutral-white);
          border-color: var(--primary-color);
        }
        
        .project-meta {
          display: flex;
          gap: 2rem;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid var(--neutral-gray);
        }
        
        .meta-item {
          display: flex;
          flex-direction: column;
        }
        
        .project-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        
        @media (min-width: 768px) {
          .project-content {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .component-list,
        .achievement-list {
          list-style: none;
          padding-left: 1.5rem;
        }
        
        .component-list li,
        .achievement-list li {
          padding: 0.5rem 0;
          position: relative;
        }
        
        .component-list li::before {
          content: '🏗️';
          position: absolute;
          left: -1.5rem;
        }
        
        .achievement-list li::before {
          content: '✅';
          position: absolute;
          left: -1.5rem;
        }
        
        .document-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }
        
        .document-card {
          background-color: var(--neutral-white);
          padding: 2rem;
          border-radius: var(--border-radius-lg);
          text-align: center;
          box-shadow: var(--shadow-light);
          transition: var(--transition);
        }
        
        .document-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-medium);
        }
        
        .document-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
      `}</style>
    </div>
  )
}

export default Infrastructure