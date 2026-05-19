import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container" data-scroll data-scroll-section data-scroll-speed="-0.2">
      <h1 className="about-heading">
        Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
      </h1>
      
      <div className="about-details">
        <div className="detail-col">
          <p>What you can expect:</p>
        </div>
        <div className="detail-col middle-col">
          <p>We create tailored presentations to help you persuade your colleagues, clients, or investors. Whether it's live or digital, delivered for one or a hundred people.</p>
          <p>We believe in the mix of strategy and design (with a bit of coffee).</p>
        </div>
        <div className="detail-col links-col">
          <p>S:</p>
          <ul>
            <li>Instagram</li>
            <li>Behance</li>
            <li>Facebook</li>
            <li>Linkedin</li>
          </ul>
        </div>
      </div>
      
      <div className="about-footer">
        <div className="approach">
          <h2>Our approach:</h2>
          <button className="button-dark button">READ MORE <div className="dot"></div></button>
        </div>
        <div className="about-image">
          {/* using placeholder for the couple image */}
          <div className="image-placeholder"></div>
        </div>
      </div>
    </div>
  );
}

export default About;
