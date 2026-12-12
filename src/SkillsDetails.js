import React from "react";
import "./SkillsDetails.css";
import SectionNav from "./SectionNav";

/*
  Grouped like the Dec 2026 résumé. Groups with logo files keep the logo grid;
  an item without a logo file gets a lettered badge. The other groups are
  shown as label chips.
*/

const logoGroups = [
  {
    category: "Languages",
    items: [
      { name: "Python", logo: "logos/python.png" },
      { name: "TypeScript", badge: "TS" },
      { name: "JavaScript", logo: "logos/Js.png" },
      { name: "PHP", logo: "logos/PHP.png" },
      { name: "SQL", logo: "logos/MySql.png" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React 19", logo: "logos/React.png" },
      { name: "AngularJS", logo: "logos/angularjs.png" },
      { name: "Tailwind CSS", badge: "TW" },
      { name: "HTML5", logo: "logos/html5.png" },
      { name: "CSS3 / SASS", logo: "logos/SASS.png" },
    ],
  },
];

const chipGroups = [
  {
    category: "AI & LLM",
    items: [
      "RAG",
      "Embeddings",
      "MCP servers",
      "LangGraph",
      "Ollama",
      "OpenAI-compatible APIs",
      "AI-assisted development with Claude Code",
    ],
  },
  {
    category: "Backend & Data",
    items: ["FastAPI", "Flask", "Node.js / Express", "Prisma", "REST APIs", "PostgreSQL", "MySQL", "ChromaDB"],
  },
  {
    category: "Quality & DevOps",
    items: ["pytest", "Jest", "Vitest", "Supertest", "Docker", "Trivy container scanning", "Git / GitHub", "Jira"],
  },
];

const certifications = [
  "Associate Cloud Engineer – Google Cloud Skill Boost",
  "Blockchain and its Applications – NPTEL (IIT Kharagpur)",
  "Web Development – IBM",
];

const SkillsDetails = ({ onNavigate }) => {
  return (
    <div className="skills-details">
      {logoGroups.map((group) => (
        <div key={group.category} className="skill-category">
          <h2>{group.category}</h2>
          <ul className="skills-grid">
            {group.items.map((skill) => (
              <li className="skill-item" key={skill.name}>
                {skill.logo ? (
                  <img src={skill.logo} alt="" className="skill-logo" />
                ) : (
                  <span className="skill-badge" aria-hidden="true">{skill.badge}</span>
                )}
                <p>{skill.name}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {chipGroups.map((group) => (
        <div key={group.category} className="skill-category">
          <h2>{group.category}</h2>
          <ul className="skill-chips">
            {group.items.map((item) => (
              <li key={item} className="skill-chip">{item}</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="theory-note">
        <strong>Blockchain:</strong> theory and design (final-year project); not used in production.
      </p>

      <h2 className="cert-heading">Certifications</h2>
      <ul className="certifications">
        {certifications.map((cert) => (
          <li key={cert}>{cert}</li>
        ))}
      </ul>

      <SectionNav current="edu-skills" onNavigate={onNavigate} />
    </div>
  );
};

export default SkillsDetails;
