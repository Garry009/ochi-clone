import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import './Featured.css';

const Featured = () => {
  const cards = [
    { title: "FYDE", img: "/images/project_1_1779090884176.png" },
    { title: "VISE", img: "/images/project_2_1779090962267.png" }
  ];

  const controls = [useAnimation(), useAnimation()];

  const handleHover = (index) => {
    controls[index].start({ y: "0%" });
  };

  const handleHoverEnd = (index) => {
    controls[index].start({ y: "100%" });
  };

  return (
    <div className="featured-section">
      <div className="featured-header">
        <h1>Featured projects</h1>
      </div>
      <div className="featured-cards">
        {cards.map((card, index) => (
          <div 
            key={index} 
            className="card-container" 
            onMouseEnter={() => handleHover(index)} 
            onMouseLeave={() => handleHoverEnd(index)}
          >
            <div className="card-header">
              <div className="dot"></div>
              <span>{card.title}</span>
            </div>
            
            <div className="card">
              <h1 className={`card-title ${index === 0 ? 'left' : 'right'}`}>
                {card.title.split('').map((char, i) => (
                  <motion.span 
                    key={i} 
                    initial={{ y: "100%" }} 
                    animate={controls[index]} 
                    transition={{ ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
                    className="char"
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
              <div className="image-wrapper">
                <img src={card.img} alt={card.title} />
              </div>
            </div>
            
            <div className="card-tags">
              <button className="tag-button">AUDIT</button>
              <button className="tag-button">COPYWRITING</button>
              <button className="tag-button">SALES DECK</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Featured;
