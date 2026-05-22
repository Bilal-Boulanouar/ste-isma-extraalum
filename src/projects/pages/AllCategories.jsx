import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data/projectsData';
import { Link } from 'react-router-dom';

const AllCategories = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />
      
      <main className="flex-grow-1 container py-5 mt-5">
   
        <div className="text-center mb-5 mt-4">
          <h1 className="display-4 fw-bold text-uppercase" style={{ color: primaryColor }}>
            Nos Réalisations
          </h1>
          <div className="mx-auto" style={{ height: '3px', width: '80px', backgroundColor: '#C41230' }}></div>
          <p className="lead text-muted mt-3">
            Découvrez nos projets par catégorie d'activité.
          </p>
        </div>


        <div className="row g-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </main>
      <div className="container mt-4">
        <Link 
          to="/" 
          className="d-inline-flex align-items-center text-decoration-none fw-bold transition-all"
          style={{ 
            color: primaryColor,
            fontSize: '0.9rem',
            letterSpacing: '0.5px'
          }}
          onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
          onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
        >
          <span className="me-2" style={{ fontSize: '1.2rem' }}>←</span>
          RETOUR À L'ACCEUIL
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default AllCategories;