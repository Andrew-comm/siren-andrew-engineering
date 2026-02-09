import { useState } from 'react'
import Hero from '../components/Hero'
import ProjectMap from '../components/ProjectMap'
import DesignBuildShowcase from '../components/DesignBuildShowcase'
import '../styles/components.css'

const Home = () => {
  const [activeTab, setActiveTab] = useState('professional')

  return (
    <>
      <Hero />
      
      <section id="story" className="section">
        <div className="container">
          <div className="story-tabs">
            <button
              className={`story-tab ${activeTab === 'professional' ? 'active' : ''}`}
              onClick={() => setActiveTab('professional')}
            >
              The Professional Story
            </button>
            <button
              className={`story-tab ${activeTab === 'social' ? 'active' : ''}`}
              onClick={() => setActiveTab('social')}
            >
              The Human Foundation
            </button>
          </div>
          
          <div className="story-content">
            {activeTab === 'professional' ? (
              <div className="story-text">
                <h2>Engineering for the Next Century</h2>
                <p>
                  "In the face of complex geological terrains and high-stakes infrastructure 
                  requirements, I operate on the principle of Structural Absolute. My professional 
                  path is defined by the rigorous oversight of the KES 493M Ketut-Mokoro 
                  Irrigation Project, where I serve as the technical lead for the Ministry of Water."
                </p>
                <p>
                  "My expertise is not just in supervising the pour of concrete or the excavation 
                  of a weir; it is in the anticipation of risk. From rerouting conveyance lines 
                  due to seismic instability to calculating the finite element analysis for a 
                  luxury maisonette, I ensure that every design is backed by international codes 
                  (Eurocodes/BS) and every site execution is a masterclass in Quality Assurance. 
                  I don't just build for today; I engineer for the next century."
                </p>
                <div className="competency-tags">
                  <span className="tag">CE2.2 - Project Management</span>
                  <span className="tag">CE3.1 - Structural Analysis</span>
                  <span className="tag">CE4.3 - Hydraulic Engineering</span>
                  <span className="tag">CE5.2 - Geotechnical Engineering</span>
                </div>
              </div>
            ) : (
              <div className="story-text">
                <h2>The Human Foundation</h2>
                <p>
                  "I believe that an engineer's most important blueprint is the one that improves 
                  human life. Working in the remote and historically insecure regions of Elgeyo 
                  Marakwet, I have learned that infrastructure is a tool for peace."
                </p>
                <p>
                  "Beyond the technical drawings, my 'social life' is an extension of my 
                  professional ethics. Whether I am facilitating community dialogues to protect 
                  sacred water sources or mentoring local youth on technical craftsmanship, 
                  I work to ensure that the projects I lead belong to the people."
                </p>
                <p>
                  "I am a marathon runner in spirit—disciplined, persistent, and always looking 
                  toward the long-term finish line. To me, civil engineering is a social contract: 
                  we build the structures that allow communities to dream, grow, and thrive in safety."
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="services" className="section section-dark">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏗️</div>
              <h3>Infrastructure Lead</h3>
              <p>
                Clerk of Works for KES 493M government assets. Expertise in 
                hydraulic structures and high-risk terrain management.
              </p>
              <ul className="service-list">
                <li>Project Supervision & Management</li>
                <li>Quality Assurance & Control</li>
                <li>Site Safety Management</li>
                <li>Contract Administration</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">📐</div>
              <h3>Design Studio</h3>
              <p>
                Total project design. I produce ArchiCAD architectural visions and 
                back them with ProtaStructure analysis (Eurocode 2 / BS 8110).
              </p>
              <ul className="service-list">
                <li>Architectural Design</li>
                <li>Structural Analysis</li>
                <li>3D Modeling & Rendering</li>
                <li>Technical Documentation</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">⚠️</div>
              <h3>Risk Engineering</h3>
              <p>
                Landslide mitigation and geotechnical rerouting—specializing in 
                the Kerio Valley topography.
              </p>
              <ul className="service-list">
                <li>Geotechnical Investigations</li>
                <li>Slope Stability Analysis</li>
                <li>Risk Assessment</li>
                <li>Mitigation Design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Ketut-Mokoro Irrigation Project</h2>
          <p className="section-subtitle">
            Interactive Map showing key project locations and progress
          </p>
          <ProjectMap />
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2>Design-Build Showcase</h2>
          <DesignBuildShowcase />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Engineer Resilience?</h2>
            <p>
              Contact us for your next infrastructure project, architectural design, 
              or structural consultation.
            </p>
            <div className="cta-actions">
              <button className="btn btn-large">Contact Us</button>
              <button className="btn btn-large btn-primary">
                Download Professional Dossier
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home