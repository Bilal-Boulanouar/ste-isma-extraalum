import React from 'react';
import { adsData } from '../data/Gallery';

const ImageSlider = () => {
  return (
    <section className="container my-5">
      <div id="mainCarousel" className="carousel slide shadow rounded-4 overflow-hidden" data-bs-ride="carousel">
        
        <div className="carousel-indicators">
          {adsData.map((_, index) => (
            <button 
              key={index}
              type="button" 
              data-bs-target="#mainCarousel" 
              data-bs-slide-to={index} 
              className={index === 0 ? "active" : ""}
            ></button>
          ))}
        </div>

        <div className="carousel-inner">
          {adsData.map((ad, index) => (
            <div key={ad.id} className={`carousel-item ${index === 0 ? "active" : ""}`} data-bs-interval="3000">
              <div style={{ height: '450px', position: 'relative' }}>
                <img src={ad.img} className="d-block w-100 h-100 object-fit-cover" alt={ad.title} />
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </section>
  );
};

export default ImageSlider;