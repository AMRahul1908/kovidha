import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import kovidhaLogo from '../assets/logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Check if link is active
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            <img src={kovidhaLogo} alt="Kovidha Developers & Granites" className="logo-img" />
          </Link>
        </div>
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" className={isActive('/')} onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" className={isActive('/about')} onClick={closeMenu}>About</Link></li>
          <li><Link to="/services" className={isActive('/services')} onClick={closeMenu}>Services</Link></li>
          <li><Link to="/projects" className={isActive('/projects')} onClick={closeMenu}>Projects</Link></li>
          <li><Link to="/contact" className={`btn-primary btn-small ${isActive('/contact')}`} onClick={closeMenu}>Contact Us</Link></li>
        </ul>
        <div className={`mobile-menu-btn ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
