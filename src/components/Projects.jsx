import React from 'react';
import p1 from '../assets/projects/1.jpeg';
import p2 from '../assets/projects/2.jpeg';
import p3 from '../assets/projects/3.jpeg';
import p4 from '../assets/projects/4.jpeg';
import p5 from '../assets/projects/5.jpeg';
import p6 from '../assets/projects/6.jpeg';
import p7 from '../assets/projects/7.jpeg';
import p8 from '../assets/projects/8.jpeg';
import p9 from '../assets/projects/9.jpeg';

const projectsList = [
  { id: 1, img: p1, title: 'Luxury Residence', desc: 'Premium Construction & Granite Finishing' },
  { id: 2, img: p2, title: 'Modern Villa', desc: 'Exclusive Architecture & Interiors' },
  { id: 3, img: p3, title: 'Serene Estate', desc: 'Urban Residential Development' },
  { id: 4, img: p4, title: 'Elegant Townhouse', desc: 'Premium Stone Work & Design' },
  { id: 5, img: p5, title: 'Urban Heights Apartments', desc: 'Modern Living Spaces' },
  { id: 6, img: p6, title: 'The Grand Mansion', desc: 'Luxurious Residential Architecture' },
  { id: 7, img: p7, title: 'Classic Bungalow', desc: 'Timeless Residential Design' },
  { id: 8, img: p8, title: 'Lakeview Villas', desc: 'Premium Waterfront Living' },
  { id: 9, img: p9, title: 'Bespoke Private Home', desc: 'Custom Residential Construction' }
];

const Projects = () => {
  return (
    <section id="projects" className="projects section-padding">
      <div className="container">
        <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title">Residential <span>Projects</span></h2>
        </div>
        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <div key={project.id} className={`project-card fade-in-up delay-${(index % 3) + 1}`}>
              <div className="project-img" style={{ height: '350px' }}>
                <img src={project.img} alt={project.title} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
