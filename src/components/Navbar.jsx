import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <h2>ochi</h2>
      </div>
      <div className="links">
        {["Services", "Our work", "About us", "Insights", "Contact"].map((item, index) => (
          <a key={index} href={`#${item.toLowerCase().replace(" ", "")}`} className={`link ${index === 4 ? 'ml-auto' : ''}`}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Navbar;
