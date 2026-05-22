import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const primaryColor = "#51443A";

  // Fonction bach t-beddel tswira mlli n-hoveriw
  const handleMouseEnter = () => {
    if (project.images.length > 1) setCurrentImg(1);
  };
  
  const handleMouseLeave = () => {
    setCurrentImg(0);
  };

  return (
    <div className="col-md-6 col-lg-4">
      <Link to={`/projects/${project.category}/${project.id}`} className="text-decoration-none">
        <div 
          className="card h-100 shadow-sm border-0 overflow-hidden"
          style={{ borderRadius: '12px' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >

          <div className="position-relative" style={{ height: '220px', overflow: 'hidden' }}>
            <img 
              src={project.images[currentImg]} 
              className="card-img-top w-100 h-100" 
              alt={project.title} 
              style={{ objectFit: 'cover', transition: 'all 0.5s ease' }} 
            />
            {/* Badge dyal "New" wla category sghira */}
            <span className="position-absolute top-0 start-0 m-3 badge bg-dark opacity-75 text-uppercase">
              {project.category}
            </span>
          </div>

          <div className="card-body text-start">
            <h6 className="fw-bold mb-1" style={{ color: primaryColor }}>{project.title}</h6>
            <p className="text-muted small mb-0">
              <i className="bi bi-clock me-1"></i> {project.duration}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProjectCard;