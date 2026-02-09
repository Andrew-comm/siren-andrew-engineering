import '../styles/components.css'

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-text">Civil Engineer | Infrastructure Supervisor</span>
          </div>
          <h1 className="hero-title">
            <span className="hero-name">Siren K.A Andrew</span>
            <span className="hero-tagline">Engineering Resilience</span>
          </h1>
          <p className="hero-description">
            "Mastering the transition from high-level architectural concepts to 
            site-specific structural reality."
          </p>
          <div className="hero-actions">
            <a href="#story" className="btn btn-large">
              The Professional Story
            </a>
            <a href="#services" className="btn btn-large btn-primary">
              Our Services
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">KES 493M+</span>
              <span className="stat-label">Project Supervision</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero