import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import facade from '../assets/images/products/murs/facade.jpg'
import cuisine from '../assets/images/products/cuisines/cuisine.jpg'
import porte from '../assets/images/products/portes/porte.jpg';
import fenetre from '../assets/images/products/fenetres/fenetre.jpg';
import escalier from '../assets/images/products/escaliers/escalier.jpg';
import SalleDeBaine from '../assets/images/products/SallesDeBaine/1.jpg';


const AllProducts = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  const categories = [
    { name: "Murs Rideaux", link: "/products/facades" },
    { name: "Portes et Cadres", link: "/products/doors" },
    { name: "Escaliers", link: "/products/escaliers" },
    { name: "Cuisines", link: "/products/cuisines" },
    { name: "Fenêtres", link: "/products/windows" },
    { name: "Salle de Baine", link: "/products/salledebaine"}
  ];

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />
      
      <main className="flex-grow-1">
        <section className="container py-5 mt-5">
          <div className="text-start mb-5">
            <h1 className="display-4 fw-bold mb-3" style={{ color: primaryColor }}>Nos Produits</h1>
            <p className="lead opacity-75 mb-4" style={{ maxWidth: '900px' }}>
              Aluminium Modern Systems a travaillé avec un large éventail de clients sur divers projets passionnants à travers le Maroc.
            </p>
            

            <div className="d-flex flex-wrap gap-4 mt-4">
              {categories.map((cat, index) => (
                <Link 
                  key={index} 
                  to={cat.link} 
                  className="text-decoration-underline fw-bold shadow-none p-0" 
                  style={{ color: primaryColor, fontSize: '0.9rem' }}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <hr className="my-5 opacity-25" />


          <div className="row g-4">
  
  <div className="col-md-4">
    <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ borderRadius: '15px' }}>
      <img 
        src={facade} 
        alt="Façades" 
        className="card-img-top" 
        style={{ height: '250px', objectFit: 'cover' }} 
      />
      <div className="card-body p-4 text-start">
        <h3 className="h5 fw-bold" style={{ color: primaryColor }}>🏢 Murs Rideaux</h3>
        <p className="small text-muted">Solutions architecturales avancées pour des façades vitrées modernes و high-tech.</p>
        <Link to="/products/facades" className="btn btn-sm text-white px-3" style={{ backgroundColor: primaryColor }}>
          Voir Détails
        </Link>
      </div>
    </div>
  </div>
 


  <div className="col-md-4">
    <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ borderRadius: '15px' }}>
      <img 
        src={porte} 
        alt="Portes" 
        className="card-img-top" 
        style={{ height: '250px', objectFit: 'cover' }} 
      />
      <div className="card-body p-4 text-start">
        <h3 className="h5 fw-bold" style={{ color: primaryColor }}>🚪 Portes et Cadres</h3>
        <p className="small text-muted">Systèmes de portes en aluminium sécurisés pour l'habitat et le tertiaire.</p>
        <Link to="/products/doors" className="btn btn-sm text-white px-3" style={{ backgroundColor: primaryColor }}>
          Voir Détails
        </Link>
      </div>
    </div>
  </div>


  <div className="col-md-4">
    <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ borderRadius: '15px' }}>
      <img 
        src={fenetre} 
        alt="Fenêtres" 
        className="card-img-top" 
        style={{ height: '250px', objectFit: 'cover' }} 
      />
      <div className="card-body p-4 text-start">
        <h3 className="h5 fw-bold" style={{ color: primaryColor }}>🪟 Fenêtres</h3>
        <p className="small text-muted">Isolation thermique et phonique avec un design épuré et moderne.</p>
        <Link to="/products/windows" className="btn btn-sm text-white px-3" style={{ backgroundColor: primaryColor }}>
          Voir Détails
        </Link>
      </div>
    </div>
  </div>

 
  <div className="col-md-4">
    <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ borderRadius: '15px' }}>
      <img 
        src={escalier}
        alt="escaliers" 
        className="card-img-top" 
        style={{ height: '250px', objectFit: 'cover' }} 
      />
      <div className="card-body p-4 text-start">
        <h3 className="h5 fw-bold" style={{ color: primaryColor }}> 🪜 Escaliers</h3>
        <p className="small text-muted"> Escaliers en aluminium modernes, solides et conçus sur mesure pour intérieur et extérieur.</p>
        <Link to="/products/escaliers" className="btn btn-sm text-white px-3" style={{ backgroundColor: primaryColor }}>
          Voir Détails
        </Link>
      </div>
    </div>
  </div>


  <div className="col-md-4">

  <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ borderRadius: '15px' }}>

    <img
      src={cuisine}
      alt="Cuisines"
      className="card-img-top"
      style={{ height: '250px', objectFit: 'cover' }}
    />

    <div className="card-body p-4 text-start">

      <h3 className="h5 fw-bold" style={{ color: primaryColor }}>
        🍽️ Cuisines Modernes
      </h3>

      <p className="small text-muted">
        Conception de cuisines modernes en aluminium avec finitions élégantes et durables.
      </p>

      <Link
        to="/products/cuisines"
        className="btn btn-sm text-white px-3"
        style={{ backgroundColor: primaryColor }}
      >
        Voir Détails
      </Link>

    </div>

  </div>

</div>
<div className="col-md-4">

  <div className="card h-100 shadow-sm border-0 overflow-hidden" style={{ borderRadius: '15px' }}>

    <img
      src={SalleDeBaine}
      alt="Salles de Bain"
      className="card-img-top"
      style={{ height: '250px', objectFit: 'cover' }}
    />

    <div className="card-body p-4 text-start">

      <h3 className="h5 fw-bold" style={{ color: primaryColor }}>
        🛁 Salles de Bain
      </h3>

      <p className="small text-muted">
        Aménagement moderne de salles de bain avec structures en aluminium élégantes et résistantes.
      </p>

      <Link
        to="/products/salledebaine"
        className="btn btn-sm text-white px-3"
        style={{ backgroundColor: primaryColor }}
      >
        Voir Détails
      </Link>

    </div>

  </div>

</div>
</div>
        </section>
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

export default AllProducts;