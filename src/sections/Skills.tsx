import React from 'react';
import { SKILL_CATEGORIES } from '../data/skills';

function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-label">Skills</p>
      <h2 className="section-title">
        Technologies I work with
      </h2>

      <div className="skills-categories">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.label}>
            <p className="skills-category-label">{category.label}</p>
            <div className="skills-list">
              {category.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  <span className="skill-chip-dot"></span>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
