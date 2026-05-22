import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  const primaryColor = "#51443A";

  return (
    <div className="col-md-4">
      <Link to={`/projects/${category.id}`} className="text-decoration-none group">
        <div className="card border-0 shadow-sm overflow-hidden position-relative" 
             style={{ borderRadius: '15px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          
          <img src={category.image} className="card-img-top" alt={category.name} style={{ height: '250px', objectFit: 'cover' }} />
          
          <div className="card-body bg-white text-center py-3">
            <h5 className="fw-bold mb-0 text-uppercase" style={{ color: primaryColor, letterSpacing: '1px' }}>
              {category.name}
            </h5>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CategoryCard;