import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero" data-scroll data-scroll-section data-scroll-speed="-0.3">
      <div className="hero-text-container">
        <div className="masker">
          <h1>WE CREATE</h1>
        </div>
        <div className="masker d-flex">
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: "9vw" }} 
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }} 
            className="hero-image-block"
          ></motion.div>
          <h1>EYE-OPENING</h1>
        </div>
        <div className="masker">
          <h1>PRESENTATIONS</h1>
        </div>
      </div>
      
      <div className="hero-footer">
        <p>For public and private companies</p>
        <p>From the first pitch to IPO</p>
        <div className="start-project">
          <div className="button">START THE PROJECT</div>
          <div className="icon-circle">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
