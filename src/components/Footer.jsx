import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer-section">
      <div className="footer-header">
        <h1 className="footer-title">READY</h1>
        <h1 className="footer-title">TO START</h1>
        <h1 className="footer-title">THE PROJECT?</h1>
      </div>
      <div className="footer-actions">
        <button className="button-dark button">START THE PROJECT</button>
        <p>OR</p>
        <button className="button">HELLO@OCHI.DESIGN</button>
      </div>
      <div className="footer-bottom">
        <div className="footer-left">
          <h2>ochi</h2>
        </div>
        <div className="footer-right">
          <div className="footer-col">
            <p className="col-title">S:</p>
            <ul>
              <li>Instagram</li>
              <li>Behance</li>
              <li>Facebook</li>
              <li>Linkedin</li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="col-title">L:</p>
            <ul>
              <li>202-1965 W 4th Ave</li>
              <li>Vancouver, Canada</li>
              <br/>
              <li>30 Chukarina St</li>
              <li>Lviv, Ukraine</li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="col-title">E:</p>
            <ul>
              <li>hello@ochi.design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
