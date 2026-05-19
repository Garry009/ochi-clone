import React from 'react';
import { motion } from 'framer-motion';
import './Marquee.css';

const Marquee = () => {
  return (
    <div className="marquee-container" data-scroll data-scroll-section data-scroll-speed="0.1">
      <div className="text-border">
        <motion.div 
          initial={{ x: "0" }} 
          animate={{ x: "-100%" }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 100 }}
          className="marquee-text-wrapper"
        >
          <h1 className="marquee-text">WE ARE OCHI</h1>
          <h1 className="marquee-text">WE ARE OCHI</h1>
          <h1 className="marquee-text">WE ARE OCHI</h1>
        </motion.div>
      </div>
    </div>
  );
}

export default Marquee;
