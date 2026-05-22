import React from "react";
import { Link } from 'react-router-dom';

const CookiesPolicy = ({ primaryColor }) => {
  return (
    <div className="container py-5">
      <h2 style={{ color: primaryColor, textAlign: "center" }}>
        Cookies Policy
      </h2>

      <p>
        Ce site web utilise des cookies afin d’améliorer l’expérience de
        navigation des utilisateurs.
      </p>

      <p>
        Les cookies nous permettent de comprendre comment les visiteurs
        utilisent le site et d’optimiser ses performances.
      </p>

      <p>
        Aucune information personnelle n’est collectée à travers les cookies.
      </p>

      <p>
        Vous pouvez désactiver les cookies à tout moment depuis les paramètres
        de votre navigateur.
      </p>

      <p>
        En continuant à utiliser ce site, vous acceptez l’utilisation des cookies.
      </p>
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
    </div>
    
  );
};

export default CookiesPolicy;