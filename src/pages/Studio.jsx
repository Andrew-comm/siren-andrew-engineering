import { useState } from 'react'
import DesignBuildShowcase from '../components/DesignBuildShowcase'
import '../styles/components.css'

const Studio = () => {
  const [activeCategory, setActiveCategory] = useState('architectural')

  const categories = {
    architectural: {
      title: 'Architectural Design',
      description: 'Innovative architectural solutions combining aesthetics with functionality.',
      projects: [
        {
          title: '4-Bedroom Luxury Maisonette',
          type: 'Residential',
          area: '450 m²',
          location: 'Nairobi',
          features: ['Sustainable design', 'Rainwater harvesting', 'Solar integration', 'Smart home automation'],
          software: ['ArchiCAD', 'Lumion', 'VRay']
        },
        {
          title: 'Commercial Office Complex',
          type: 'Commercial',
          area: '2,800 m²',
          location: 'Eldoret',
          features: ['LEED Certified', 'Energy efficient', 'Flexible office spaces', 'Green rooftop'],
          software: ['ArchiCAD', 'AutoCAD', 'Enscape']
        },
        {
          title: 'Community Health Center',
          type: 'Institutional',
          area: '1,200 m²',
          location: 'Elgeyo Marakwet',
          features: ['Accessible design', 'Natural ventilation', 'Local materials', 'Solar powered'],
          software: ['ArchiCAD', 'SketchUp', 'Twinmotion']
        }
      ]
    },
    structural: {
      title: 'Structural Engineering',
      description: 'Robust structural designs ensuring safety and durability.',
      projects: [
        {
          title: 'Multi-Storey Car Park',
          type: 'Commercial',
          capacity: '250 vehicles',
          location: 'Nakuru',
          features: ['Post-tensioned slabs', 'Seismic resistant', 'Prefabricated elements', 'Quick assembly'],
          software: ['ProtaStructure', 'ETABS', 'SAFE']
        },
        {
          title: 'Pedestrian Bridge',
          type: 'Infrastructure',
          span: '45 meters',
          location: 'Kerio Valley',
          features: ['Cable-stayed design', 'Wind resistant', 'Corrosion protection', 'Low maintenance'],
          software: ['STAAD.Pro', 'MIDAS', 'AutoCAD']
        },
        {
          title: 'Industrial Warehouse',
          type: 'Industrial',
          area: '5,000 m²',
          location: 'Mombasa',
          features: ['Pre-engineered steel', 'Large clear spans', 'Crane support', 'Natural lighting'],
          software: ['ProtaStructure', 'Tekla', 'SAP2000']
        }
      ]
    }
  }

  const category = categories[activeCategory]

  return (
    <div className="studio-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Design Studio</h1>
            <p className="hero-description">
              Where architectural vision meets structural integrity. Complete design solutions from concept to construction.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="studio-categories">
            <button 
              className={`category-btn ${activeCategory === 'architectural' ? 'active' : ''}`}
              onClick={() => setActiveCategory('architectural')}
            >
              <span className="category-icon">🏠</span>
              <span className="category-text">Architectural Design</span>
            </button>
            <button 
              className={`category-btn ${activeCategory === 'structural' ? 'active' : ''}`}
              onClick={() => setActiveCategory('structural')}
            >
              <span className="category-icon">📐</span>
              <span className="category-text">Structural Engineering</span>
            </button>
          </div>

          <div className="category-header">
            <h2>{category.title}</h2>
            <p>{category.description}</p>
          </div>

          <div className="projects-grid">
            {category.projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-image">
                  <div className="image-placeholder">
                    {activeCategory === 'architectural' ? '🏢' : '🏗️'}
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <div className="project-meta">
                    <span className="project-type">{project.type}</span>
                    <span className="project-location">{project.location}</span>
                  </div>
                  <div className="project-specs">
                    {project.area && <span>Area: {project.area}</span>}
                    {project.capacity && <span>Capacity: {project.capacity}</span>}
                    {project.span && <span>Span: {project.span}</span>}
                  </div>
                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-software">
                    <h4>Software Used:</h4>
                    <div className="software-tags">
                      {project.software.map((software, idx) => (
                        <span key={idx} className="software-tag">{software}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2>Design-Build Showcase</h2>
          <p className="section-subtitle">
            Complete project workflow from design to construction
          </p>
          <DesignBuildShowcase />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="design-process">
            <h2>Our Design Process</h2>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <h3>Concept Development</h3>
                <p>Initial sketches and conceptual designs based on client requirements and site analysis.</p>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <h3>Technical Design</h3>
                <p>Detailed architectural and structural designs using industry-standard software.</p>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <h3>Analysis & Optimization</h3>
                <p>Structural analysis, code compliance checks, and design optimization.</p>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <h3>Documentation</h3>
                <p>Complete construction drawings, specifications, and tender documents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <style jsx>{`
        .studio-categories {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          justify-content: center;
        }
        
        .category-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          padding: 2rem;
          background: none;
          border: 2px solid var(--neutral-gray);
          border-radius: var(--border-radius-lg);
          cursor: pointer;
          transition: var(--transition);
          min-width: 200px;
        }
        
        .category-btn.active {
          background-color: var(--primary-color);
          color: var(--neutral-white);
          border-color: var(--primary-color);
        }
        
        .category-icon {
          font-size: 3rem;
        }
        
        .category-text {
          font-weight: 600;
          font-size: 1.1rem;
        }
        
        .category-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        @media (min-width: 768px) {
          .projects-grid {
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          }
        }
        
        .project-card {
          background-color: var(--neutral-white);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-light);
          transition: var(--transition);
        }
        
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-medium);
        }
        
        .project-image {
          height: 200px;
          background-color: var(--neutral-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .image-placeholder {
          font-size: 4rem;
        }
        
        .project-info {
          padding: 2rem;
        }
        
        .project-meta {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        
        .project-type,
        .project-location {
          background-color: var(--neutral-light);
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius);
          font-size: 0.9rem;
        }
        
        .project-specs {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          font-weight: 600;
          color: var(--primary-color);
        }
        
        .project-features ul {
          list-style: none;
          padding-left: 1rem;
        }
        
        .project-features li {
          padding: 0.25rem 0;
          position: relative;
        }
        
        .project-features li::before {
          content: '•';
          position: absolute;
          left: -1rem;
          color: var(--accent-color);
        }
        
        .software-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        
        .software-tag {
          background-color: var(--neutral-light);
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius);
          font-size: 0.8rem;
        }
        
        .design-process {
          text-align: center;
        }
        
        .process-steps {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-top: 3rem;
        }
        
        @media (min-width: 768px) {
          .process-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1024px) {
          .process-steps {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        .process-step {
          padding: 2rem;
          background-color: var(--neutral-white);
          border-radius: var(--border-radius-lg);
          position: relative;
        }
        
        .step-number {
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 40px;
          background-color: var(--accent-color);
          color: var(--primary-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 1.2rem;
        }
      `}</style>
    </div>
  )
}

export default Studio