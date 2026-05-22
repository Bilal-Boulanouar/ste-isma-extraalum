import React from "react";
import { Link } from 'react-router-dom';

const PrivacyPolicy = ({ primaryColor }) => {
  return (
    <div className="container py-5">
      <h2 style={{ color: primaryColor, textAlign: "center" }}>
        Privacy Policy
      </h2>

      <p>
        STE ISMA EXTRA ALUM SARL s’engage à respecter la vie privée de ses
        visiteurs.
      </p>

      <p>
        Les informations que vous fournissez via le formulaire de contact
        (nom, téléphone, email) sont utilisées uniquement pour répondre à vos
        demandes.
      </p>

      <p>
        Nous ne vendons, n’échangeons et ne partageons pas vos données
        personnelles avec des tiers.
      </p>

      <p>
        Ce site est un site vitrine et ne nécessite pas de création de compte
        ni de collecte de données sensibles.
      </p>

      <p>
        En utilisant ce site, vous acceptez cette politique de confidentialité.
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

export default PrivacyPolicy;