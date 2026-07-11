import React from 'react';
import Projects from '../components/Projects';
import './PageStyles.css';

const ProjectsPage = () => {
  return (
    <div className="page-content">
      <div className="page-header">
        <div className="container fade-in-up">
          <h1>Featured  <span>Projects</span></h1>
          <p>Explore our proudest achievements in commercial and residential construction.</p>
        </div>
      </div>
      <Projects />
    </div>
  );
};

export default ProjectsPage;
