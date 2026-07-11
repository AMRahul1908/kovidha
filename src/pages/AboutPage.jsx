import React from 'react';
import About from '../components/About';
import './PageStyles.css';

const AboutPage = () => {
  return (
    <div className="page-content">
      {/* <div className="page-header">
        <div className="container fade-in-up">
          <h1>About <span>Us</span></h1>
          <p>Discover our journey, mission, and the excellence we bring to every project.</p>
        </div>
      </div> */}
      <About />
    </div>
  );
};

export default AboutPage;
