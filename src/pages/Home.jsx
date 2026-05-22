import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ImageSlider from '../sections/ImageSlider';
import { Link } from 'react-router-dom';
import facade from '../assets/images/products/murs/facade.jpg';
import porte from '../assets/images/products/portes/porte.jpg';
import fenetre from '../assets/images/products/fenetres/fenetre.jpg';
import CategoryCard from '../projects/components/CategoryCard';
import { categories } from '../projects/data/projectsData';

const Home = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  return (

    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />
      <main className="flex-grow-1">

        <ImageSlider />
  <section className="container py-5 my-4 text-center">
  <div className="row justify-content-center">
    <div className="col-lg-8">
      

      <h1 className="display-4 fw-bold mb-4" style={{ color: primaryColor }}>
        STE ISMA EXTRA ALUM SARL 
      </h1>


      <p className="lead mb-5 opacity-90" style={{ color: primaryColor, lineHeight: '1.8' }}>
      Bienvenue chez STE ISMA EXTRA ALUM SARL , votre spécialiste en solutions aluminium modernes et sur mesure.
Depuis 2012, notre entreprise accompagne particuliers et professionnels dans la réalisation de projets alliant qualité, design et durabilité.
      </p>


      <Link 
    to="/about" 
    className="btn px-4 py-2 rounded-pill shadow-sm text-white" 
    style={{ 
      backgroundColor: primaryColor,
      transition: 'all 0.3s ease',
      fontWeight: '600',
      fontSize: '0.95rem' 
    }}
    onMouseOver={(e) => {
      e.target.style.opacity = '0.9';
      e.target.style.transform = 'translateY(-2px)'; 
    }}
    onMouseOut={(e) => {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }}
  >
    Voir plus
  </Link>

    </div>
  </div>
  </section>

<section className="py-5">
  <div className="container">
<div className="container d-flex justify-content-center my-4 text-center">

  <div className="col-lg-8">

    <h1
      className="display-4 fw-bold mb-4"
      style={{ color: primaryColor }}
    >
      Nos Produits
    </h1>

    <p
      className="lead mb-5 opacity-90"
      style={{ color: primaryColor, lineHeight: '1.8' }}
    >
      STE ISMA EXTRA ALUM SARL propose une large gamme de solutions en aluminium pour les projets résidentiels et commerciaux, incluant les fenêtres, portes, façades et escaliers.

Nos réalisations allient design moderne, solidité, performance thermique et durabilité, tout en respectant les standards de qualité les plus exigeants.

Grâce à notre savoir-faire et notre expérience, nous accompagnons nos clients dans la conception et la réalisation de projets sur mesure, adaptés à leurs besoins et à leurs espaces.
    </p>

  </div>

</div>
    <div className="row g-4 justify-content-center">

      <div className="col-md-4">
        <div className="card border-0 shadow-sm overflow-hidden position-relative" 
             style={{ borderRadius: '15px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <img 
            src={facade}
            alt="Façades" 
            className="card-img-top" 
            style={{ height: '250px', objectFit: 'cover' }} 
          />
          <div className="card-body p-4 text-start d-flex flex-column">
            <h3 className="h5 fw-bold" style={{ color: primaryColor }}>🏢 Murs Rideaux</h3>
            <p className="small text-muted flex-grow-1">Solutions architecturales avancées pour des façades vitrées modernes et high-tech.</p>
            <Link to="/products/facades" className="btn btn-sm text-white px-4 mt-3" style={{ backgroundColor: primaryColor, borderRadius: '8px', width: 'fit-content' }}>
              Voir Détails
            </Link>
          </div>
        </div>
      </div>


      <div className="col-md-4">
        <div className="card border-0 shadow-sm overflow-hidden position-relative" 
             style={{ borderRadius: '15px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <img 
            src={porte} 
            alt="Portes" 
            className="card-img-top" 
            style={{ height: '250px', objectFit: 'cover' }} 
          />
          <div className="card-body p-4 text-start d-flex flex-column">
            <h3 className="h5 fw-bold" style={{ color: primaryColor }}>🚪 Portes et Cadres</h3>
            <p className="small text-muted flex-grow-1">Systèmes de portes en aluminium sécurisés pour l'habitat et le tertiaire.</p>
            <Link to="/products/doors" className="btn btn-sm text-white px-4 mt-3" style={{ backgroundColor: primaryColor, borderRadius: '8px', width: 'fit-content' }}>
              Voir Détails
            </Link>
          </div>
        </div>
      </div>

  
      <div className="col-md-4">
        <div className="card border-0 shadow-sm overflow-hidden position-relative" 
             style={{ borderRadius: '15px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <img 
            src={fenetre}  
            alt="Fenêtres" 
            className="card-img-top" 
            style={{ height: '250px', objectFit: 'cover' }} 
          />
          <div className="card-body p-4 text-start d-flex flex-column">
            <h3 className="h5 fw-bold" style={{ color: primaryColor }}>🪟 Fenêtres</h3>
            <p className="small text-muted flex-grow-1">Isolation thermique et phonique avec un design épuré et moderne.</p>
            <Link to="/products/windows" className="btn btn-sm text-white px-4 mt-3" style={{ backgroundColor: primaryColor, borderRadius: '8px', width: 'fit-content' }}>
              Voir Détails
            </Link>
          </div>
        </div>
      </div>
    </div>

   
    <div className="text-center mt-4">
  <Link 
    to="/products" 
    className="btn px-4 py-2 rounded-pill shadow-sm text-white" 
    style={{ 
      backgroundColor: primaryColor,
      transition: 'all 0.3s ease',
      fontWeight: '600',
      fontSize: '0.95rem' 
    }}
    onMouseOver={(e) => {
      e.target.style.opacity = '0.9';
      e.target.style.transform = 'translateY(-2px)'; 
    }}
    onMouseOut={(e) => {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }}
  >
    Voir tous les produits
  </Link>
</div>
  </div>
</section>

<section>
  <div className="container">
    <div className="container d-flex justify-content-center my-4 text-center">

  <div className="col-lg-8">

    <h1
      className="display-4 fw-bold mb-4"
      style={{ color: primaryColor }}
    >
      Nos Projets Réalisés
    </h1>

    <p
      className="lead mb-5 opacity-90"
      style={{ color: primaryColor, lineHeight: '1.8' }}
    >
      Découvrez une sélection de nos projets réalisés dans le domaine de l’aluminium.
      Nous intervenons dans la conception et l’installation de façades modernes, fenêtres,
      portes, cuisines, escaliers et salles de bain.
      Chaque projet est conçu sur mesure avec un souci de qualité, de durabilité et de design.
    </p>

  </div>

</div>
    <div className="row g-4 justify-content-center">
          {categories.slice(0, 3).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
        <div className="text-center mt-4">
  <Link 
    to="/projects" 
    className="btn px-4 py-2 rounded-pill shadow-sm text-white" 
    style={{ 
      backgroundColor: primaryColor,
      transition: 'all 0.3s ease',
      fontWeight: '600',
      fontSize: '0.95rem' 
    }}
    onMouseOver={(e) => {
      e.target.style.opacity = '0.9';
      e.target.style.transform = 'translateY(-2px)'; 
    }}
    onMouseOut={(e) => {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }}
  >
    Voir tous les projects
  </Link>
  </div>
        </div>

</section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;