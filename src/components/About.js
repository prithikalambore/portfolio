import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <h2>About Me</h2>
        <div className="about-text">
          <p>
            I’m an aspiring software developer with a passion for crafting innovative digital solutions. What began as curiosity has grown into a drive to design and build applications that are not only functional but also intuitive and impactful.
          </p>
          <p>
            My core expertise lies in modern web technologies such as React.js, JavaScript, and responsive design, and I thrive on transforming complex problems into clean, user-friendly solutions. Recently, I’ve also been exploring the exciting world of AI and intelligent agents, expanding my skills beyond the web to emerging technologies.
          </p>
          <p>
            Outside of coding, I enjoy experimenting with new tools, learning new languages, and staying on top of the latest trends in software and AI development. My goal is to keep learning, keep building, and create technology that makes a real difference.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;