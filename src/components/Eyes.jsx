import React, { useEffect, useState } from 'react';
import './Eyes.css';

const Eyes = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="eyes-section">
      <div className="eyes-container" data-scroll data-scroll-speed="-0.7">
        <div className="play-text">PLAY</div>
        <div className="eyes">
          <div className="eye">
            <div className="pupil">
              <div className="iris" style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}>
                <div className="dot"></div>
              </div>
            </div>
          </div>
          <div className="eye">
            <div className="pupil">
              <div className="iris" style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}>
                <div className="dot"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
