import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import escalier1 from '../../assets/images/products/escaliers/1.jpeg';
import escalier2 from '../../assets/images/products/escaliers/2.jpeg';
import escalier3 from '../../assets/images/products/escaliers/3.jpeg';
import escalier from '../../assets/images/products/escaliers/escalier.jpg';


const Escaliers = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

    const variants = [
      { name: "Escalier Droit Moderne", img: escalier1 },
      { name: "Escalier en Colimaçon", img: escalier2 },
      { name: "Escalier Extérieur Aluminium", img: escalier3 }
    ];

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />

      <main className="flex-grow-1 container py-5 mt-5">

        <div className="row align-items-center mb-5 text-start">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold" style={{ color: primaryColor }}>
              Escaliers en Aluminium
            </h1>

            <p className="lead text-muted">
              Conception et fabrication d’escaliers modernes en aluminium,
              alliant sécurité, design et durabilité pour vos espaces
              intérieurs et extérieurs.
            </p>
          </div>

          <div className="col-md-6">
            <img
                src={escalier}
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
  <h3 className="fw-bold mb-4 text-start" style={{ color: primaryColor }}>Types de Escaliers</h3>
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
          className="d-inline-flex align-items-center text-decoration-none fw-bold"
          style={{ color: primaryColor, fontSize: '0.9rem', letterSpacing: '0.5px' }}
        >
          <span className="me-2" style={{ fontSize: '1.2rem' }}>←</span>
          RETOUR À TOUS LES PRODUITS
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default Escaliers;