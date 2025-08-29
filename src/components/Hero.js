import React from 'react';
import './Hero.css';

function Hero() {
  return (
      <div className="hero-section">
      <nav className="navbar">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      
        <h1>Hi, I'm Prithika</h1>
        <p>Aspiring Software Developer | From Web Apps to AI Agents</p>
        <a href="#projects" className="cta-btn">View My Projects</a>
      </div>
  );
}

export default Hero;