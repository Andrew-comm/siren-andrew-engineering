import { useState } from 'react'
import '../styles/components.css'

const Vault = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [activeSection, setActiveSection] = useState('documents')
  const [show2FA, setShow2FA] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    if (username === 'admin' && password === 'password') {
      setShow2FA(true)
    }
  }

  const handle2FA = (code) => {
    if (code === '123456') {
      setIsAuthenticated(true)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="vault-login">
        <div className="auth-modal">
          <div className="auth-content">
            <div className="vault-icon">🔒</div>
            <h2>Engineering Vault</h2>
            <p>Secure login required for professional evidence access</p>
            
            {!show2FA ? (
              <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="form-control"
                    placeholder="Enter username"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control"
                    placeholder="Enter password"
                  />
                </div>
                
                <button type="submit" className="btn btn-large">
                  Login
                </button>
              </form>
            ) : (
              <div className="twofa-form">
                <h3>Two-Factor Authentication</h3>
                <p>Enter the 6-digit code from your authenticator app</p>
                <div className="code-input">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength="1"
                      className="code-digit"
                      onChange={(e) => {
                        if (e.target.value.length === 1) {
                          const nextInput = e.target.nextElementSibling
                          if (nextInput) nextInput.focus()
                        }
                      }}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => handle2FA('123456')}
                  className="btn btn-large"
                >
                  Verify
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="vault-page">
      <section className="hero-section section-dark">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Engineering Vault</h1>
            <p className="hero-description">
              Secure repository of professional evidence, documentation, and project records.
            </p>
            <div className="vault-stats">
              <div className="stat-item">
                <span className="stat-number">150+</span>
                <span className="stat-label">Documents</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Site Photos</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">25+</span>
                <span className="stat-label">Projects</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="vault-navigation">
            <button 
              className={`vault-nav-btn ${activeSection === 'documents' ? 'active' : ''}`}
              onClick={() => setActiveSection('documents')}
            >
              📄 Documents
            </button>
            <button 
              className={`vault-nav-btn ${activeSection === 'photos' ? 'active' : ''}`}
              onClick={() => setActiveSection('photos')}
            >
              🖼️ Photo Log
            </button>
            <button 
              className={`vault-nav-btn ${activeSection === 'credentials' ? 'active' : ''}`}
              onClick={() => setActiveSection('credentials')}
            >
              🎓 Credentials
            </button>
            <button 
              className={`vault-nav-btn ${activeSection === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveSection('upload')}
            >
              📤 Upload
            </button>
          </div>

          <div className="vault-content">
            {activeSection === 'documents' && (
              <div className="documents-section">
                <h2>Professional Documents</h2>
                <div className="document-list">
                  {[
                    { title: 'Ketut-Mokoro Monthly Report - Jan 2024', date: '2024-01-31', type: 'PDF', size: '2.4 MB' },
                    { title: 'Structural Calculations - 4-Bedroom Maisonette', date: '2023-11-15', type: 'PDF', size: '5.1 MB' },
                    { title: 'Geotechnical Survey - Kerio Valley', date: '2023-09-22', type: 'PDF', size: '3.8 MB' },
                    { title: 'Project Management Plan - Ketut-Mokoro', date: '2023-08-10', type: 'DOCX', size: '1.2 MB' },
                    { title: 'Quality Control Checklist', date: '2023-07-05', type: 'PDF', size: '0.8 MB' },
                    { title: 'Safety Audit Report - Site A', date: '2023-06-18', type: 'PDF', size: '1.5 MB' },
                  ].map((doc, index) => (
                    <div key={index} className="document-item">
                      <div className="document-info">
                        <h4>{doc.title}</h4>
                        <div className="document-meta">
                          <span>Date: {doc.date}</span>
                          <span>Type: {doc.type}</span>
                          <span>Size: {doc.size}</span>
                        </div>
                      </div>
                      <div className="document-actions">
                        <button className="btn">View</button>
                        <button className="btn btn-primary">Download</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'photos' && (
              <div className="photos-section">
                <h2>Site Photo Log</h2>
                <div className="photo-grid">
                  {[
                    { title: 'Weir Foundation Rebar', date: '2024-02-10', location: 'River Embolot', tags: ['#Reinforcement', '#Inspection'] },
                    { title: 'Concrete Pour - Column', date: '2024-02-08', location: 'Site B', tags: ['#Concrete', '#Quality'] },
                    { title: 'Excavation Progress', date: '2024-02-05', location: 'Ketut-Mokoro', tags: ['#Excavation', '#Progress'] },
                    { title: 'Pipeline Installation', date: '2024-02-03', location: 'Conveyance Line', tags: ['#Pipeline', '#Installation'] },
                    { title: 'Formwork Setup', date: '2024-02-01', location: 'Site A', tags: ['#Formwork', '#Preparation'] },
                    { title: 'Structural Steel Erection', date: '2024-01-28', location: 'Warehouse Site', tags: ['#Steel', '#Erection'] },
                  ].map((photo, index) => (
                    <div key={index} className="photo-item watermark">
                      <div className="photo-thumbnail">
                        <span className="photo-icon">🖼️</span>
                      </div>
                      <div className="photo-info">
                        <h4>{photo.title}</h4>
                        <p>{photo.date} - {photo.location}</p>
                        <div className="photo-tags">
                          {photo.tags.map((tag, idx) => (
                            <span key={idx} className="photo-tag">{tag}</span>
                          ))}
                        </div>
                        <button className="btn btn-small">View Details</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'credentials' && (
              <div className="credentials-section">
                <h2>Professional Credentials</h2>
                <div className="credentials-grid">
                  {[
                    { title: 'B.Sc. Civil & Structural Engineering', issuer: 'University of Nairobi', year: '2008', icon: '🎓' },
                    { title: 'EBK Graduate Registration', issuer: 'Engineers Board of Kenya', year: '2010', icon: '📜' },
                    { title: 'Project Management Professional', issuer: 'PMI', year: '2015', icon: '📋' },
                    { title: 'Ministry Appointment Letter', issuer: 'Ministry of Water', year: '2022', icon: '🏛️' },
                    { title: 'Structural Design Certification', issuer: 'IEK', year: '2018', icon: '🏗️' },
                    { title: 'Reference Letters', issuer: 'Various Clients', year: '2023', icon: '✉️' },
                  ].map((cred, index) => (
                    <div key={index} className="credential-item">
                      <div className="credential-icon">{cred.icon}</div>
                      <h3>{cred.title}</h3>
                      <p>{cred.issuer}</p>
                      <p className="cred-year">{cred.year}</p>
                      <button className="btn">View Certificate</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'upload' && (
              <div className="upload-section">
                <h2>Upload New Entry</h2>
                <form className="upload-form">
                  <div className="form-group">
                    <label htmlFor="image">Upload Image</label>
                    <div className="file-upload">
                      <label htmlFor="image" className="file-upload-label">
                        <div className="upload-icon">📤</div>
                        <span>Click to upload or drag and drop</span>
                        <span className="file-hint">WebP format recommended (Max 10MB)</span>
                      </label>
                      <input type="file" id="image" accept="image/*" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="project">Project/Location</label>
                      <select id="project" className="form-control">
                        <option value="">Select Project</option>
                        <option value="ketut-mokoro">Ketut-Mokoro Irrigation Project</option>
                        <option value="kerio-valley">Kerio Valley Road Project</option>
                        <option value="river-embolot">River Embolot Weir</option>
                        <option value="site-a">Construction Site A</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="competency">Competency Code</label>
                      <select id="competency" className="form-control">
                        <option value="">Select Code</option>
                        <option value="CE2.2">CE2.2 - Project Management</option>
                        <option value="CE3.1">CE3.1 - Structural Analysis</option>
                        <option value="CE4.3">CE4.3 - Hydraulic Engineering</option>
                        <option value="CE5.2">CE5.2 - Geotechnical Engineering</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">Technical Description</label>
                    <textarea
                      id="description"
                      className="form-control"
                      rows="6"
                      placeholder="Enter detailed technical report..."
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Engineering Tags</label>
                    <div className="tag-selector">
                      {['#Reinforcement', '#Concrete', '#Excavation', '#Inspection', '#Hydraulic', '#Structural'].map(tag => (
                        <button
                          key={tag}
                          type="button"
                          className="tag-option"
                          onClick={(e) => {
                            e.currentTarget.classList.toggle('selected')
                          }}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-large">
                      Upload Entry
                    </button>
                    <button type="button" className="btn btn-large btn-primary">
                      Save Draft
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        .vault-login {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .auth-content {
          text-align: center;
        }
        
        .vault-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }
        
        .login-form,
        .twofa-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 2rem;
        }
        
        .code-input {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
        }
        
        .code-digit {
          width: 40px;
          height: 40px;
          text-align: center;
          font-size: 1.2rem;
          border: 2px solid var(--neutral-gray);
          border-radius: var(--border-radius);
        }
        
        .code-digit:focus {
          border-color: var(--accent-color);
          outline: none;
        }
        
        .vault-navigation {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        
        @media (min-width: 768px) {
          .vault-navigation {
            flex-direction: row;
          }
        }
        
        .vault-nav-btn {
          padding: 1rem 2rem;
          background: none;
          border: 2px solid var(--neutral-gray);
          border-radius: var(--border-radius);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .vault-nav-btn.active {
          background-color: var(--primary-color);
          color: var(--neutral-white);
          border-color: var(--primary-color);
        }
        
        .documents-section,
        .photos-section,
        .credentials-section,
        .upload-section {
          padding: 2rem 0;
        }
        
        .document-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .document-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          background-color: var(--neutral-white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
        }
        
        @media (max-width: 768px) {
          .document-item {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
        
        .document-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.9rem;
          color: var(--text-light);
          margin-top: 0.5rem;
        }
        
        .document-actions {
          display: flex;
          gap: 0.5rem;
        }
        
        .photo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 1.5rem;
        }
        
        .photo-item {
          background-color: var(--neutral-white);
          border-radius: var(--border-radius);
          overflow: hidden;
          box-shadow: var(--shadow-light);
        }
        
        .photo-thumbnail {
          height: 150px;
          background-color: var(--neutral-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .photo-icon {
          font-size: 3rem;
        }
        
        .photo-info {
          padding: 1rem;
        }
        
        .photo-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin: 0.5rem 0;
        }
        
        .photo-tag {
          background-color: var(--primary-color);
          color: var(--neutral-white);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.8rem;
        }
        
        .btn-small {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
        }
        
        .credentials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1.5rem;
        }
        
        .credential-item {
          background-color: var(--neutral-white);
          padding: 2rem;
          border-radius: var(--border-radius);
          text-align: center;
          box-shadow: var(--shadow-light);
        }
        
        .credential-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .cred-year {
          font-weight: 600;
          color: var(--accent-color);
          margin: 0.5rem 0;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        
        @media (min-width: 768px) {
          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .file-upload {
          border: 2px dashed var(--neutral-gray);
          padding: 3rem 2rem;
          text-align: center;
          border-radius: var(--border-radius);
          cursor: pointer;
          transition: var(--transition);
        }
        
        .file-upload:hover {
          border-color: var(--accent-color);
          background-color: rgba(255, 215, 0, 0.05);
        }
        
        .file-upload-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
        }
        
        .file-hint {
          font-size: 0.9rem;
          color: var(--text-light);
        }
        
        .tag-selector {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .tag-option {
          padding: 0.5rem 1rem;
          background-color: var(--neutral-light);
          border: 1px solid var(--neutral-gray);
          border-radius: 50px;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .tag-option.selected {
          background-color: var(--accent-color);
          border-color: var(--accent-color);
          color: var(--primary-color);
        }
        
        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }
      `}</style>
    </div>
  )
}

export default Vault