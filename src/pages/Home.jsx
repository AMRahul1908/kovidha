import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import PremiumGranites from '../components/PremiumGranites';

const Home = () => {
  return (
    <>
      <Hero />

      {/* Intro Section */}
      <section className="section-padding bg-dark">
        <div className="container">
          <div className="about-grid">
            <div className="about-text slide-in-left">
              <h2 className="section-title">Building <span>Legacies</span></h2>
              <p>At Kovidha Developers & Granites, we don't just build structures; we craft environments that inspire. Combining cutting-edge engineering with the timeless elegance of premium natural stones, we deliver projects that stand the test of time.</p>
              <Link to="/about" className="btn-primary" style={{ marginTop: '1.5rem' }}>Discover Our Story</Link>
            </div>
            <div className="about-image slide-in-right">
              <img src="/images/project.png" alt="Kovidha Construction" style={{ borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.6)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title fade-in-up">Our <span>Expertise</span></h2>
          <p className="fade-in-up delay-1" style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto', fontSize: '1.1rem' }}>
            Comprehensive solutions from groundbreaking construction to the finest architectural finishes.
          </p>

          <div className="services-grid fade-in-up delay-2">
            <div className="service-card">
              <div className="icon">🏗️</div>
              <h3>Construction</h3>
              <p>State-of-the-art residential and commercial construction with uncompromising quality and safety standards.</p>
            </div>
            <div className="service-card">
              <div className="icon">💎</div>
              <h3>Premium Granites</h3>
              <p>Sourcing, processing, and installing the finest natural stones for luxurious and durable finishes.</p>
            </div>
            <div className="service-card">
              <div className="icon">📐</div>
              <h3>Architectural Design</h3>
              <p>Innovative design solutions that perfectly balance aesthetics, functionality, and sustainability.</p>
            </div>
          </div>

          <div className="fade-in-up delay-3" style={{ marginTop: '3.5rem' }}>
            <Link to="/services" className="btn-secondary">View All Services</Link>
          </div>
        </div>
      </section>



      {/* Types of Granites extracted to component */}
      <PremiumGranites />

      {/* CTA Section */}
      <section className="section-padding text-center" style={{ position: 'relative', background: 'url("/images/hero.png") center/cover fixed' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(rgba(10,10,12,0.85), rgba(10,10,12,0.95))' }}></div>
        <div className="container fade-in-up" style={{ position: 'relative', zIndex: 2 }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--white)', fontFamily: '"Playfair Display", serif' }}>Ready to build your dream?</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            Let's discuss your next project. Our team of experts is ready to bring your vision to reality with unmatched precision.
          </p>
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>
    </>
  );
};

export default Home;
