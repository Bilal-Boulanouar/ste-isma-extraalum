import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import porte1 from '../../assets/images/products/portes/3.jpeg';
import porte2 from '../../assets/images/products/portes/6.jpeg';
import porte3 from '../../assets/images/products/portes/4.jpeg';
import porte from '../../assets/images/products/portes/porte.jpg';

const Doors = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  const variants = [
    { name: "Portes Coulissantes", img: porte1 },
    { name: "Portes Battantes", img: porte2 },
    { name: "Systèmes Pivotants", img: porte3 }
  ];

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />
      <main className="flex-grow-1 container py-5 mt-5">
        <div className="row align-items-center mb-5 text-start">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold" style={{ color: primaryColor }}>Portes et Cadres</h1>
            <p className="lead text-muted">Solutions d'entrée robustes et élégantes, conçues pour la sécurité et une isolation thermique optimale.</p>
          </div>
          <div className="col-md-6">
            <img
                          src={porte}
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
          <div className="col-md-6"><div className="p-4 bg-white shadow-sm rounded-4 h-100 text-center"><h4>📍 Usage</h4><p>Résidentiel & Commercial</p></div></div>
          <div className="col-md-6"><div className="p-4 bg-white shadow-sm rounded-4 h-100 text-center"><h4>⏳ Temps de Pose</h4><p>4 à 7 Jours</p></div></div>
        </div>

        <h3 className="fw-bold mb-4" style={{ color: primaryColor }}>Modèles Disponibles</h3>
        <div className="row g-4 mb-5">
          {variants.map((v, i) => (
            <div key={i} className="col-md-4">
              <div className="card border-0 shadow-sm overflow-hidden" style={{ borderRadius: '15px' }}>
                <img src={v.img} className="card-img-top" alt={v.name} style={{height: '200px', objectFit: 'cover'}}/>
                <div className="card-body text-center font-weight-bold"><h6>{v.name}</h6></div>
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
export default Doors;