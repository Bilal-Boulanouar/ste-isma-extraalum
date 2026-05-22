import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Contact = () => {
  const primaryColor = "#51443A"; 
  const bgColor = "#F3E9D5";
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Information',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    

    const whatsappMessage = `*Nouveau Message de Contact*%0A%0A` +
      `*Nom:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Téléphone:* ${formData.phone}%0A` +
      `*Sujet:* ${formData.subject}%0A` +
      `*Message:* ${formData.message}`;
    
    const whatsappNumber = "212661318438"; 
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
  };

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: bgColor }}>
      <Navbar />

      <main className="flex-grow-1 container py-5 mt-5">

        <div className="text-start mb-5 border-bottom pb-4">
            <p className="fw-bold" style={{ color: primaryColor }}>
                Si vous avez une demande spécifique ou si vous souhaitez un devis gratuit, n'hésitez pas à remplir le formulaire ci-dessous.
            </p>
        </div>
        <div className="row g-5">
          <div className="col-md-5 text-start">
            <h1 className="fw-bold mb-4" style={{ fontSize: '2.5rem' }}>Entrer en contact</h1>
            
            <div className="mb-4">
              <h6 className="fw-bold text-uppercase">Siège Social</h6>
              <p className="mb-0 text-muted">Ouled Teyeb</p>
              <p className="mb-0 text-muted">Fes, Maroc</p>
            </div>

            <div className="mb-4">
              <h6 className="fw-bold text-uppercase">Tel</h6>
              <p className="text-muted">+212 661 31 84 38<br/>
              +212 618 06 50 10
              </p>
            </div>

            <div className="mb-4 ">
              <h6 className="fw-bold text-uppercase">Demandes Générales</h6>
              <p className="text-muted">Yakoub113@gmail.com</p>
            </div>
          </div>

  
          <div className="col-md-7 text-start">
            <h2 className="fw-bold mb-4">Contact form</h2>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-12 mb-3">
                  <label className="small fw-bold">Nom Complet (Requis)</label>
                  <input type="text" className="form-control rounded-0 border-dark" required 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
              </div>

              <div className="mb-3">
                <label className="small fw-bold">Email (Requis)</label>
                <input type="email" className="form-control rounded-0 border-dark" required 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="small fw-bold">Téléphone</label>
                  <input type="text" className="form-control rounded-0 border-dark" 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="small fw-bold">Sujet</label>
                  <select className="form-select rounded-0 border-dark" 
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}>
                    <option>General Information</option>
                    <option>Devis</option>
                    <option>Support Technique</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="small fw-bold">Message</label>
                <textarea className="form-control rounded-0 border-dark" rows="5" required
                  onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
              </div>

              <button type="submit" className="btn btn-danger rounded-0 px-4 py-2 text-uppercase fw-bold" style={{ backgroundColor: '#51443A', borderColor: '#51443A' }}>
                Submit
              </button>
            </form>
          </div>
        </div>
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

export default Contact;