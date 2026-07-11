import React from 'react';
import Contact from '../components/Contact';
import './PageStyles.css';

const ContactPage = () => {
  return (
    <div className="page-content">
      <div className="page-header">
        <div className="container fade-in-up">
          <h1>Contact <span>Us</span></h1>
          <p>We are here to build your dreams. Reach out to us today.</p>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
