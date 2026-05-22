import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import fenetre1 from '../../assets/images/products/fenetres/5.jpeg';
import fenetre2 from '../../assets/images/products/fenetres/11.jpeg';

import fenetre4 from '../../assets/images/products/fenetres/7.jpeg';
import fenetre from '../../assets/images/products/fenetres/fenetre.jpg';

const Windows = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  const variants = [
    { name: "Fenêtres Coulissantes", img: fenetre2 },
    { name: "Fenêtres à Soufflet", img: fenetre1 },
    { name: "Châssis Fixes", img: fenetre4 }
  ];

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />
      <main className="flex-grow-1 container py-5 mt-5">
        <div className="row align-items-center mb-5 text-start">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold" style={{ color: primaryColor }}>Fenêtres Aluminium</h1>
            <p className="lead text-muted">Isolation thermique et phonique exceptionnelle avec des profilés fins pour maximiser la lumière naturelle dans vos espaces.</p>
          </div>
          <div className="col-md-6">
            <img
                          src={fenetre}
                          className="img-fluid rounded-4 shadow"
                          alt="Facades"
                          style={{
                            width: "500px",
                            height: '300px', objectFit: 'cover',
                
                          }}
                        />
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-6"><div className="p-4 bg-white shadow-sm rounded-4 h-100 text-center"><h4>📍 Usage</h4><p>Résidentiel (Villas & Appartements)</p></div></div>
          <div className="col-md-6"><div className="p-4 bg-white shadow-sm rounded-4 h-100 text-center"><h4>⏳ Temps de Pose</h4><p>3 à 6 Jours</p></div></div>
        </div>

        <h3 className="fw-bold mb-4 text-start" style={{ color: primaryColor }}>Nos Modèles</h3>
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
export default Windows;