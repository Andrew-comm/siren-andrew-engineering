import { useState } from 'react'
import '../styles/components.css'

const DesignBuildShowcase = () => {
  const [activeView, setActiveView] = useState('architectural')

  const views = {
    architectural: {
      title: 'Architectural Design',
      items: [
        {
          id: 1,
          title: '4-Bedroom Maisonette',
          description: 'Modern luxury residence with sustainable design features',
          type: '3D Render',
          software: 'ArchiCAD + Lumion'
        },
        {
          id: 2,
          title: 'Commercial Complex',
          description: 'Mixed-use development with retail and office spaces',
          type: '3D Render',
          software: 'ArchiCAD + VRay'
        },
        {
          id: 3,
          title: 'Community Center',
          description: 'Multi-purpose facility for rural community',
          type: 'Concept Design',
          software: 'ArchiCAD'
        }
      ]
    },
    structural: {
      title: 'Structural Engineering',
      items: [
        {
          id: 1,
          title: 'Rebar Schedule - 4-Bedroom',
          description: 'Detailed reinforcement specifications and schedules',
          type: 'Technical Drawing',
          software: 'ProtaStructure'
        },
        {
          id: 2,
          title: 'Column & Beam Details',
          description: 'Structural element design and connection details',
          type: 'Detail Drawing',
          software: 'ProtaStructure + AutoCAD'
        },
        {
          id: 3,
          title: 'Foundation Design',
          description: 'Geotechnical analysis and foundation design',
          type: 'Analysis Report',
          software: 'ProtaStructure + PLAXIS'
        }
      ]
    },
    construction: {
      title: 'Construction Progress',
      items: [
        {
          id: 1,
          title: '3-Bedroom Residence',
          description: 'Current construction progress photos',
          type: 'Site Photos',
          progress: '65% Complete'
        },
        {
          id: 2,
          title: 'Foundation Works',
          description: 'Excavation and foundation construction',
          type: 'Site Photos',
          progress: 'Completed'
        },
        {
          id: 3,
          title: 'Structural Frame',
          description: 'Column and beam installation progress',
          type: 'Site Photos',
          progress: 'In Progress'
        }
      ]
    }
  }

  return (
    <div className="showcase-container">
      <div className="showcase-tabs">
        {Object.keys(views).map(viewKey => (
          <button
            key={viewKey}
            className={`showcase-tab ${activeView === viewKey ? 'active' : ''}`}
            onClick={() => setActiveView(viewKey)}
          >
            {views[viewKey].title}
          </button>
        ))}
      </div>

      <div className="showcase-content">
        {views[activeView].items.map(item => (
          <div key={item.id} className="showcase-item">
            <div className="showcase-image">
              {activeView === 'architectural' && '🏠'}
              {activeView === 'structural' && '📐'}
              {activeView === 'construction' && '👷'}
            </div>
            <div className="showcase-info">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <div className="showcase-meta">
                <span className="meta-type">{item.type}</span>
                {item.software && <span className="meta-software">{item.software}</span>}
                {item.progress && (
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{
                        width: item.progress === 'Completed' ? '100%' : 
                               item.progress === '65% Complete' ? '65%' : '50%'
                      }}
                    ></div>
                    <span className="progress-text">{item.progress}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        .showcase-meta {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .meta-type, .meta-software {
          font-size: 0.9rem;
          opacity: 0.8;
        }
        
        .progress-bar {
          height: 6px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          overflow: hidden;
          position: relative;
          margin-top: 0.5rem;
        }
        
        .progress-fill {
          height: 100%;
          background-color: var(--accent-color);
          transition: width 0.3s ease;
        }
        
        .progress-text {
          position: absolute;
          top: -20px;
          right: 0;
          font-size: 0.8rem;
          font-weight: 600;
        }
      `}</style>
    </div>
  )
}

export default DesignBuildShowcase