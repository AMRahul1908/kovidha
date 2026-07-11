import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" style={{ backgroundImage: "url('/images/hero.png')" }}></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="fade-in-up">Building Excellence,<br/><span>Carving Perfection.</span></h1>
        <p className="fade-in-up delay-1">Kovidha Developers and Granites Private Limited. We bring your architectural visions to life with robust construction and premium stone.</p>
        <div className="hero-cta fade-in-up delay-2">
          <Link to="/services" className="btn-primary">Our Services</Link>
          <Link to="/projects" className="btn-secondary">View Projects</Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
