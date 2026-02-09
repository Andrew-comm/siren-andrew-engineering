import { useState } from 'react'
import '../styles/components.css'

const ProjectMap = () => {
  const [activeLayer, setActiveLayer] = useState('all')

  const projectLocations = [
    {
      id: 1,
      name: 'Intake Weir',
      description: 'Main water intake structure for the irrigation system',
      coordinates: { x: 30, y: 40 },
      status: 'completed',
      details: 'Completed in Q2 2023. Capacity: 5,000 m³/day'
    },
    {
      id: 2,
      name: 'Sedimentation Basin',
      description: 'Water treatment and sedimentation facility',
      coordinates: { x: 50, y: 60 },
      status: 'in-progress',
      details: 'Under construction. Expected completion: Q4 2024'
    },
    {
      id: 3,
      name: 'Conveyance Line Reroute',
      description: 'Pipeline rerouting due to geotechnical concerns',
      coordinates: { x: 70, y: 30 },
      status: 'planned',
      details: 'Planned reroute of 2.5km pipeline section'
    },
    {
      id: 4,
      name: 'Pumping Station',
      description: 'Main water pumping facility',
      coordinates: { x: 40, y: 70 },
      status: 'completed',
      details: 'Operational since January 2024'
    },
    {
      id: 5,
      name: 'Distribution Network',
      description: 'Secondary distribution pipelines',
      coordinates: { x: 60, y: 50 },
      status: 'in-progress',
      details: '50% complete. Serving 500+ households'
    }
  ]

  const filteredLocations = activeLayer === 'all' 
    ? projectLocations 
    : projectLocations.filter(loc => loc.status === activeLayer)

  return (
    <div className="map-container">
      <div className="map-placeholder">
        <div className="map-placeholder-content">
          <h3>Interactive Project Map</h3>
          <p>Mapbox integration showing project locations and status</p>
          <div className="map-controls">
            <button 
              className={`map-btn ${activeLayer === 'all' ? 'active' : ''}`}
              onClick={() => setActiveLayer('all')}
            >
              All Locations
            </button>
            <button 
              className={`map-btn ${activeLayer === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveLayer('completed')}
            >
              Completed
            </button>
            <button 
              className={`map-btn ${activeLayer === 'in-progress' ? 'active' : ''}`}
              onClick={() => setActiveLayer('in-progress')}
            >
              In Progress
            </button>
            <button 
              className={`map-btn ${activeLayer === 'planned' ? 'active' : ''}`}
              onClick={() => setActiveLayer('planned')}
            >
              Planned
            </button>
          </div>
          
          <div className="map-visualization">
            {filteredLocations.map(location => (
              <div
                key={location.id}
                className="map-marker"
                style={{
                  left: `${location.coordinates.x}%`,
                  top: `${location.coordinates.y}%`
                }}
              >
                <div className="marker-pin"></div>
                <div className="marker-tooltip">
                  <h4>{location.name}</h4>
                  <p>{location.description}</p>
                  <small>{location.details}</small>
                  <div className={`status-indicator status-${location.status}`}>
                    {location.status.replace('-', ' ').toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        .map-visualization {
          position: relative;
          width: 100%;
          height: 300px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: var(--border-radius);
          margin-top: 2rem;
          overflow: hidden;
        }
        
        .status-indicator {
          display: inline-block;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
          margin-top: 0.5rem;
        }
        
        .status-completed {
          background-color: #28a745;
          color: white;
        }
        
        .status-in-progress {
          background-color: #ffc107;
          color: black;
        }
        
        .status-planned {
          background-color: #6c757d;
          color: white;
        }
      `}</style>
    </div>
  )
}

export default ProjectMap