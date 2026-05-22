import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProjectCard from '../components/ProjectCard';
import { projectsData, categories } from '../data/projectsData';

const CategoryList = () => {
  const { categoryName } = useParams(); 
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";


  const filteredProjects = projectsData.filter(p => p.category === categoryName);

  
  const categoryTitle = categories.find(c => c.id === categoryName)?.name || categoryName;

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />

      <main className="flex-grow-1 container py-5 mt-5" >

        <div className="text-start mb-5">
          <h2 className="fw-bold text-uppercase" style={{ color: primaryColor }}>
            Projets : {categoryTitle}
          </h2>
          <p className="text-muted">Explorez nos travaux récents dans ce secteur.</p>
        </div>

        <div className="row g-4 mb-5">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <p className="lead text-muted">Aucun projet trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </main>
      <div className='container'>
      <div className="text-start mb-4">
          <Link to="/projects" className="text-decoration-none fw-bold" style={{ color: primaryColor }}>
            ← Retour aux Projects
          </Link>
        </div>
        </div>

      <Footer />
    </div>
  );
};

export default CategoryList;