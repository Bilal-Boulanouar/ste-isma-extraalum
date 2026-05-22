import React from 'react';
import  { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const primaryColor = "#51443A";
  const bgColor = "#F3E9D5";
  const hoverColor = "#C41230";
  
  const dropdownStyle = {
    display: showDropdown ? 'block' : 'none',
    position: 'absolute',
    backgroundColor: '#fff',
    minWidth: '220px',
    boxShadow: '0px 8px 16px 0px rgba(0,0,0,0.1)',
    zIndex: 1,
    listStyle: 'none',
    padding: '15px 0',
    margin: 0,
    borderTop: `3px solid ${primaryColor}`, 
    borderRadius: '0'
  };

  const itemStyle = {
    padding: '8px 20px',
    textDecoration: 'none',
    display: 'block',
    color: primaryColor,
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: '0.2s'
  };
  return (
    <nav className="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: bgColor }}>
      <div className="container">

<a className="navbar-brand d-flex align-items-center" href="/">

  <div className="d-flex align-items-center justify-content-center me-3" 
       style={{ 
         width: '180px', 
         height: '65px', 
         backgroundColor: 'transparent', 
         overflow: 'hidden'
       }}>
    
    <img 
      src={logo} 
      alt="Logo" 
      style={{ 
        width: '100%', 
        height: '100%', 
        objectFit: 'contain',
        mixBlendMode: 'multiply'
      }} 
    />
  </div>

</a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold">
<li 
              className="nav-item position-relative"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <Link 
                className="nav-link fw-bold" 
                to="/products" 
                style={{ color: primaryColor, paddingBottom: '20px' }}
              >
                Produits
              </Link>

              <ul style={dropdownStyle}>
                <li>
                  <Link to="/products/facades" style={itemStyle} 
                    onMouseOver={(e) => e.target.style.color = hoverColor}
                    onMouseOut={(e) => e.target.style.color = primaryColor}>
                    Facades
                  </Link>
                </li>
                <li>
                  <Link to="/products/doors" style={itemStyle}
                    onMouseOver={(e) => e.target.style.color = hoverColor}
                    onMouseOut={(e) => e.target.style.color = primaryColor}>
                    Portes et Cadres
                  </Link>
                </li>
                <li>
                  <Link to="/products/windows" style={itemStyle}
                    onMouseOver={(e) => e.target.style.color = hoverColor}
                    onMouseOut={(e) => e.target.style.color = primaryColor}>
                    Fenetres
                  </Link>
                </li>
                <li>
                  <Link to="/products/cuisines" style={itemStyle}
                    onMouseOver={(e) => e.target.style.color = hoverColor}
                    onMouseOut={(e) => e.target.style.color = primaryColor}>
                    Cuisines
                  </Link>
                </li>
                <li>
                  <Link to="/products/escaliers" style={itemStyle}
                    onMouseOver={(e) => e.target.style.color = hoverColor}
                    onMouseOut={(e) => e.target.style.color = primaryColor}>
                    Escaliers
                  </Link>
                </li>
                 <li>
                  <Link to="/products/salledebaine" style={itemStyle}
                    onMouseOver={(e) => e.target.style.color = hoverColor}
                    onMouseOut={(e) => e.target.style.color = primaryColor}>
                    Salle De Baine
                  </Link>
                </li>
              </ul>
            </li>


      <li className="nav-item">
        <Link className="nav-link" style={{ color: primaryColor }} to="/about">
          À Propos
        </Link>
      </li>


      <li className="nav-item">
        <a className="nav-link" style={{ color: primaryColor }} href="/projects">
          Projects
        </a>
      
      </li>
          </ul>
          
          <div className="d-flex align-items-center gap-2">
            <button className="btn fw-bold px-4" 
                    style={{ backgroundColor: primaryColor, color: bgColor }}>
              <a className="nav-link"  href="/contact">Contact Us</a>
            </button>
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;