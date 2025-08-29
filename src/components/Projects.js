import React from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

function Projects() {
  const projectData = [
    {
      title: "Digital Wellbeing Tracker",
      description: "Chrome extension to track website usage and encourage breaks with mindful browsing alerts.",
      tech: "React.js, JavaScript, Chrome Extension API",
      github: "https://github.com/prithikalambore/digital-wellbeing-tracker-chrome-extension",
      demo: "#"
    },
    {
      title: "AI Semantic Search Engine",
      description: "Google-like search engine using Sentence-BERT for intelligent, context-aware search results.",
      tech: "Python, Flask, Sentence-BERT, AI/ML",
      github: "https://github.com/prithikalambore/semantic-search-engine",
      demo: "#"
    },
    {
      title: "PDF Processor Web App",
      description: "Comprehensive PDF processing tool that generates summaries, mindmaps, and interactive flowcharts.",
      tech: "React.js, Node.js, Express, PDF.js",
      github: "https://github.com/prithikalambore/pdf-processor",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-content">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projectData.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
              github={project.github}
              demo={project.demo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;