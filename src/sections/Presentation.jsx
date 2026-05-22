import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ImageSlider from '../sections/ImageSlider';
import { Link } from 'react-router-dom';


const About = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      {/* 1. Navbar */}
      <Navbar />

      <main className="flex-grow-1">
       
        <ImageSlider />

   
        <section className="container py-5 mt-4">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              
     
              <h1 className="display-3 fw-bold mb-5" style={{ color: primaryColor }}>
                À Propos de STE ISMA EXTRA ALUM SARL  
              </h1>


              <div className="mx-auto" style={{ maxWidth: '800px' }}>
<div className="container py-5">
  <p
    className="fs-5 lh-lg"
    style={{
      color: primaryColor,
      textAlign: "center",
      fontWeight: "400",
      opacity: "0.95",
      maxWidth: "1000px",
      margin: "0 auto",
    }}
  >
    Bienvenue chez{" "}
    <span style={{ fontWeight: "700" }}>
      STE ISMA EXTRA ALUM SARL
    </span>
    , votre spécialiste en solutions aluminium modernes et sur mesure.
    Depuis{" "}
    <span style={{ fontWeight: "600" }}>
      2012
    </span>
    , notre entreprise accompagne particuliers et professionnels dans la
    réalisation de projets alliant qualité, design et durabilité.
  </p>

  
  <p
    className="fs-5 lh-lg mt-4"
    style={{
      color: primaryColor,
      textAlign: "center",
      opacity: "0.9",
      maxWidth: "1000px",
      margin: "0 auto",
    }}
  >
    Notre priorité est d’offrir des réalisations fiables, esthétiques et
    conçues avec des matériaux de haute qualité afin de garantir satisfaction
    et longévité.
  </p>

  <div className="mt-5 text-center">
    <h3
      className="fw-bold mb-4"
      style={{ color: primaryColor }}
    >
      Pourquoi nous choisir ?
    </h3>

    <div className="d-flex flex-wrap justify-content-center gap-4">
      <span>✔ Qualité professionnelle</span>
      <span>✔ Finitions modernes</span>
      <span>✔ Respect des délais</span>
      <span>✔ Équipe expérimentée</span>
      <span>✔ Prix compétitifs</span>
    </div>
  </div>
</div>

</div>

 
              <div className="row mt-5 pt-4">
                <div className="col-md-4">
                  <h2 className="fw-bold" style={{ color: primaryColor }}>+15 Ans</h2>
                  <p className="text-muted">D'Expérience</p>
                </div>
                <div className="col-md-4">
                  <h2 className="fw-bold" style={{ color: primaryColor }}>+500</h2>
                  <p className="text-muted">Projets Réalisés</p>
                </div>
                <div className="col-md-4">
                  <h2 className="fw-bold" style={{ color: primaryColor }}>100%</h2>
                  <p className="text-muted">Satisfaction Client</p>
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

export default About;