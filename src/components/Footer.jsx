import React from 'react';

const Footer = () => {
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";


  return (
    <footer className="mt-5" style={{ backgroundColor: bgColor, borderTop: `1px solid ${primaryColor}22` }}>

      <div className="container py-5">
        <div className="row">
          

          <div className="col-md-4 mb-4" style={{ color: primaryColor }}>
            <h5 className="fw-bold mb-4">Contact Us</h5>
            <div className="small opacity-80">
              <p className="mb-1 fw-bold">STE ISMA EXTRA ALUM SARL </p>
              <p className="mb-1">SARL DE CAPITAL DE 100.000,00 DHS adress: 134 LOTS <br/>CITE DES FLEURS 2 RTE AIN CHKEF FES</p>
              <p className="mb-1">IF: 66277800/I.C.E: 003697870000095-TP: 13007183-RC FES <br/>85077-CNSS: 6078882</p>
              <p className="mb-3">Lieu de Travail: Ouled Teyeb Fes-Saiss Fes </p>
              <p className="mb-3">06 61 31 84 38</p>
              <div className="d-inline-block p-2 rounded-circle" style={{ backgroundColor: primaryColor, color: bgColor }}>
                <i className="bi bi-linkedin"></i>
              </div>
            </div>
          </div>


          <div className="col-md-3 mb-4" style={{ color: primaryColor }}>
            <h5 className="fw-bold mb-4">Our Projects</h5>
            <ul className="list-unstyled small opacity-80">
              <li className="mb-2"><a href="/projects/Écoles" className="text-decoration-none" style={{ color: primaryColor }}>Ecoles</a></li>
              <li className="mb-2"><a href="/projects/cuisines" className="text-decoration-none" style={{ color: primaryColor }}>Cuisines</a></li>
              <li className="mb-2"><a href="/projects/salles-de-baine" className="text-decoration-none" style={{ color: primaryColor }}>Salle de Baine</a></li>
              <li className="mb-2"><a href="/projects/salles-de-football" className="text-decoration-none" style={{ color: primaryColor }}>Salle de Football</a></li>
              <li className="mb-2"><a href="/projects/facades" className="text-decoration-none" style={{ color: primaryColor }}>Facades</a></li>
              <li className="mb-2"><a href="/projects/escaliers" className="text-decoration-none" style={{ color: primaryColor }}>Escaliers</a></li>
            </ul>
          </div>


          <div className="col-md-5 mb-4 text-md-end">
<div
  className="rounded-4 overflow-hidden shadow"
  style={{
    height: "250px",
    border: `2px solid ${primaryColor}20`,
  }}
>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2142.310878098189!2d-4.991761512455885!3d33.9503060426241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9f890076b242fb%3A0xeb61ea2637e8c518!2sSTE%20isma%20extralum!5e1!3m2!1sfr!2sma!4v1778608064737!5m2!1sfr!2sma"
    width="100%"
    height="100%"
    style={{
      border: 0,
      filter: "grayscale(10%) contrast(1.05)",
    }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="STE ISMA EXTRA ALUM SARL Location"
  />
</div>
            
            <div className="d-flex gap-2 justify-content-md-end">
              <button className="btn btn-sm text-white px-3" style={{ backgroundColor: "#1A1614" }}><a href="/privacy" className="text-decoration-none" style={{ color: bgColor }}>Privacy Policy</a></button>
              <button className="btn btn-sm text-white px-3" style={{ backgroundColor: "#1A1614" }}><a href="/cookies" className="text-decoration-none" style={{ color: bgColor }}>Cookies </a></button>
            </div>
          </div>

        </div>
      </div>


      <div style={styles.footer}>
      <p style={styles.text}>
        © 2026 STE ISMA EXTRA ALUM SARL developed by {' '}
        <a 
          href="https://bilal-boulanouar.vercel.app/" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={styles.link}
        >
          Boulanouar Bilal
        </a>
      </p>
    </div>
    </footer>
  );
};
const styles = {
  footer: { 
    background: '#1a1d20', // Dak l-lon l-ghameq li f tswira
    color: '#ffffff', 
    padding: '15px 0', 
    textAlign: 'center',
    width: '100%',
    marginTop: 'auto',
    borderTop: '1px solid #333'
  },
  text: { 
    margin: 0, 
    fontSize: '0.9rem',
    letterSpacing: '0.5px'
  },
  link: { 
    color: '#ffffff', // Khllito b l-byed bhal f tswira
    textDecoration: 'none', 
    fontWeight: '500',
    borderBottom: '1px solid transparent',
    transition: '0.3s'
  }
};

export default Footer;