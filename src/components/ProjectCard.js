import React from 'react';
import './ProjectCard.css';

function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p className="project-description">{description}</p>
      <p className="project-tech"><strong>Tech:</strong> {tech}</p>
      <div className="project-buttons">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="project-btn github">
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;