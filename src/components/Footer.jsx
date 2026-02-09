import '../styles/components.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>SIREN & ANDREW</h3>
            <p>Engineering Resilience through structural excellence and innovative design.</p>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Elgeyo Marakwet, Kenya</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>contact@siren-andrew.eng.ke</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+254 700 000 000</span>
              </div>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/infrastructure">Infrastructure Projects</a></li>
              <li><a href="/studio">Design Studio</a></li>
              <li><a href="/services">Our Services</a></li>
              <li><a href="/vault">Engineering Vault</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Services</h3>
            <ul className="footer-links">
              <li><a href="#services">Infrastructure Supervision</a></li>
              <li><a href="#services">Architectural Design</a></li>
              <li><a href="#services">Structural Engineering</a></li>
              <li><a href="#services">Geotechnical Consulting</a></li>
              <li><a href="#services">Project Management</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Certifications</h3>
            <div className="certifications">
              <div className="cert-badge">EBK</div>
              <div className="cert-badge">IEK</div>
              <div className="cert-badge">ISO 9001</div>
              <div className="cert-badge">NCA</div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Siren K.A Andrew. All rights reserved.</p>
          <p>Civil Engineer | Infrastructure Supervisor | Architectural Designer</p>
          <p className="disclaimer">
            This website is secured with SSL encryption. Private vault access requires authentication.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer