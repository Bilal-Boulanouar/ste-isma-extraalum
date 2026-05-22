import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import alu1 from '../../assets/images/products/murs/1.jpeg';
import alu2 from '../../assets/images/products/murs/2.jpeg';
import alu5 from '../../assets/images/products/murs/5.jpeg';
import facade from '../../assets/images/products/murs/facade.jpg'

const Facades = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  const variants = [
    { name: "Mur Rideau Grille", img: alu1 },
    { name: "Vitrages Extérieurs Collés", img: alu2 },
    { name: "Façades Double Peau", img: alu5 }
  ];

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />
      <main className="flex-grow-1 container py-5 mt-5">
        <div className="row align-items-center mb-5 text-start">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold" style={{ color: primaryColor }}>Murs Rideaux</h1>
            <p className="lead text-muted">Des solutions de façades légères et vitrées pour une architecture moderne, offrant transparence et performance énergétique.</p>
          </div>
          <div className="col-md-6" style={{ textAlign: "left" }}>
            <img
              src={facade}
              className="img-fluid rounded-4 shadow"
              alt="Facades"
              style={{
                width: "500px",
                height: '300px', objectFit: 'cover',
    
              }}
            />
          </div>
        </div>

        <div className="row g-4 mb-5 justify-content-center">
  
  <div className="col-md-6">
    <div className="p-4 bg-white shadow-sm rounded-4 h-100 text-center">
      <h4>📍 Usage</h4>
      <p>Immeubles & Bureaux</p>
    </div>
  </div>

  <div className="col-md-6">
    <div className="p-4 bg-white shadow-sm rounded-4 h-100 text-center">
      <h4>⏳ Temps de Pose</h4>
      <p>15 à 30 Jours</p>
    </div>
  </div>

</div>

        <h3 className="fw-bold mb-4 text-start" style={{ color: primaryColor }}>Types de Façades</h3>
        <div className="row g-4 mb-5">
          {variants.map((v, i) => (
            <div key={i} className="col-md-4">
              <div className="card border-0 shadow-sm overflow-hidden" style={{ borderRadius: '15px' }}>
                <img src={v.img} className="card-img-top" alt={v.name} style={{height: '220px', objectFit: 'cover'}}/>
                <div className="card-body text-center fw-bold"><h6>{v.name}</h6></div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <div className="container mt-4">
        <Link 
          to="/products" 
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
          RETOUR À TOUS LES PRODUITS
        </Link>
      </div>
      <Footer />
    </div>
  );
};
export default Facades;