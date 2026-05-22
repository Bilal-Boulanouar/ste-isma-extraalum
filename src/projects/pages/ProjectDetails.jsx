import React from 'react';
import { useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Link } from "react-router-dom";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const project = projectsData.find(p => p.id === projectId);

  const primaryColor = "#51443A"; 
  const bgColor = "#F3E9D5"; 

  if (!project) return <div className="text-center py-5">Projet non trouvé.</div>;

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />

      <main className="flex-grow-1" style={{ marginTop: '100px' }}>
        <div className="container">
          
          
          <div className="row justify-content-center mb-5">
            <div className="col-lg-11">
              <div id="projectHeroCarousel" className="carousel slide shadow-lg" data-bs-ride="carousel" style={{ borderRadius: '25px', overflow: 'hidden' }}>
                <div className="carousel-inner">
                  {project.images.map((img, index) => (
                    <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
                      <img 
                        src={img} 
                        className="d-block w-100" 
                        style={{ height: '60vh', objectFit: 'cover' }} 
                        alt={project.title} 
                      />
                  
                      <div className="carousel-caption d-none d-md-block" style={{ backgroundColor: 'rgba(81, 68, 58, 0.7)', borderRadius: '15px', bottom: '40px', left: '15%', right: '15%' }}>
                        <h3 className="fw-bold text-white">{project.title}</h3>
                        <p className="small text-white-50">Détails techniques : {project.technique}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="carousel-control-prev" type="button" data-bs-target="#projectHeroCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#projectHeroCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>
            </div>
          </div>

          
          <div className="row justify-content-center pb-5">
            <div className="col-lg-8 text-center">
              <h2 className="fw-bold mb-3" style={{ color: primaryColor, fontSize: '2.2rem' }}>
                {project.title}
              </h2>
              
              <div className="d-flex justify-content-center gap-3 mb-4">
                <span className="badge px-3 py-2" style={{ backgroundColor: primaryColor, color: bgColor }}>
                   {project.duration}
                </span>
                <span className="badge px-3 py-2 border border-dark text-dark">
                  {project.technique}
                </span>
              </div>

              <div className="bg-white p-5 shadow-sm rounded-4 text-start">
                <h5 className="fw-bold mb-3" style={{ color: primaryColor }}>Description du Projet</h5>
                <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>
                  {project.description}
                </p>
                <hr className="my-4" />
                <div className="row">
                  <div className="col-md-6">
                    <p className="mb-1 fw-bold">Secteur :</p>
                    <p className="text-uppercase small">{project.category}</p>
                  </div>
                  <div className="col-md-6 text-md-end">
                    <p className="mb-1 fw-bold">Statut :</p>
                    <p className="small">Réalisé avec succès</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
      <div className='container'>
      <div className="text-start mb-4">
      <Link to={-1} className="text-decoration-none fw-bold" style={{ color: primaryColor }}>
        ← Retour aux secteurs
      </Link>
      </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProjectDetails;