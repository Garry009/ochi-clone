import React from 'react';
import './Cards.css';

const Cards = () => {
  return (
    <div className="cards-section">
      <div className="card-container-left">
        <div className="card dark-card">
          <h2 className="logo-text">ochi</h2>
          <button className="card-btn">&copy;2019-2022</button>
        </div>
      </div>
      <div className="card-container-right">
        <div className="card dark-card half-card">
          <h2 className="logo-text">Clutch</h2>
          <button className="card-btn">RATING 5.0 ON CLUTCH</button>
        </div>
        <div className="card dark-card half-card">
          <h2 className="logo-text logo-small">THE FUTUR</h2>
          <button className="card-btn">BUSINESS BOOTCAMP ALUMNI</button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
