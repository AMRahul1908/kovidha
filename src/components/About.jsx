import React from 'react';

const About = () => {
  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-text slide-in-left">
            <h2 className="section-title">About <span>Kovidha</span></h2>
            <p>At <strong>Kovidha Developers & Granites Pvt Ltd</strong>, we merge the art of construction with the timeless beauty of natural stone. With years of expertise in the industry, we have established ourselves as pioneers in delivering high-end residential and commercial projects.</p>
            <p>Our dual expertise in state-of-the-art construction methodologies and the sourcing of premium granites allows us to offer unmatched quality, durability, and aesthetic appeal to every project we undertake.</p>
            <div className="stats">
              <div className="stat-item">
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>60+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Granite Varieties</p>
              </div>
            </div>
          </div>
          <div className="about-image slide-in-right">
            <img src="/images/granite.png" alt="Premium Granite Slabs" />
            <div className="experience-badge">
              <span className="number">100%</span>
              <span className="text">Quality<br />Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
