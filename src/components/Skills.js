import React from 'react';
import './Skills.css';

function Skills() {
  const skills = [
    { name: 'React.js', level: 85 },
    { name: 'JavaScript', level: 90 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'Python', level: 80 },
    { name: 'Git/GitHub', level: 85 },
    { name: 'Responsive Design', level: 90 },
    { name: 'UI/UX Design', level: 75 }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-content">
        <h2>Skills & Technologies</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;