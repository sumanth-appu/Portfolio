import React from "react";
import "./ProjectsDetails.css";
import NextSection from "./NextSection";

/* =========================
   WORK / PROFESSIONAL PROJECTS
========================= */

const workProjects = [
  {
    title: "Smart EMS – QC Process, HES Commissioning & Asset Profile Module",
    description:
      "Worked on a Smart Energy Management System (EMS) focusing on Quality Control (QC) processes and HES commissioning workflows. In addition, developed and enhanced an Asset Profile module that consolidates all relevant information of a Consumer, DTR, or Feeder into a single view. The module enables users to conveniently access meter details, commissioning status, QC stages, and related data, improving visibility and reducing dependency on multiple system screens.",
    technologies: "AngularJS | PHP | JavaScript | SQL | HTML | CSS",
    github: null, // Internal / Confidential
  },
];


/* =========================
   PERSONAL / ACADEMIC PROJECTS
========================= */

const personalProjects = [
    {
    title: "Education Result & Record Management System (Blockchain)",
    type: "Final Year Project (Research & Design)",
    description:
        "IPR-registered final year research project. Proposed and documented a blockchain-based system for secure, tamper-evident storage and verification of academic credentials. Designed data flows, smart contract structure, and access control logic to enable transparent verification by institutions and employers.",
    technologies: "Blockchain (Conceptual) | Solidity | Ethereum | web3.js(JavaScript) | HTML | CSS",
    github: null, // Research / IPR-registered work
    },
  {
    title: "GENEBAGS – Online Bag Shopping System",
    description:
      "Full-stack e-commerce application with user authentication, product catalog, cart functionality, and database persistence. Built end-to-end: schema design, Flask backend, and a SASS-styled frontend.",
    technologies: "MySQL | HTML | CSS | SASS | Python (Flask)",
    github: "https://github.com/sumanth-appu/GeneBag-DBMS_Project",
  },
  {
    title: "Movie Finder Website",
    description:
      "A movie discovery tool built in vanilla JavaScript — no framework, no library. Fetches data from an external API, renders results dynamically, and manages state entirely in plain JS.",
    technologies: "JavaScript | HTML | CSS",
    github: "https://github.com/sumanth-appu/Movie-Finder",
  },
  {
    title: "WebSocket Chat Application",
    description:
      "Real-time chat application using native WebSockets — no third-party chat library. Implemented connection management, message routing, and session handling in Node.js with a plain JS client.",
    technologies: "JavaScript | HTML | CSS | Node.js",
    github:
      "https://github.com/sumanth-appu/codeClause-Intrenship/tree/main/Websocket_chatApp",
  },
  {
    title: "ClipNest – Image & Text Notes Mobile App",
    type: "Personal Project",
    description:
      "Built a cross-platform mobile application for creating image and text-based notes with offline storage support. Focused on clean UI, animations, and local data persistence.",
    technologies: "React Native | TypeScript | AsyncStorage | React Native Paper",
    github: null,
  },
];

// "React Native | TypeScript" -> ["React Native", "TypeScript"]
const techList = (technologies) =>
  technologies.split("|").map((t) => t.trim()).filter(Boolean);

const ProjectCard = ({ project, confidential }) => (
  <article className="project-item">
    <div className="project-header">
      <h3>{project.title}</h3>
      {confidential && <span className="project-badge">Confidential</span>}
    </div>
    {project.type && <p className="project-type">{project.type}</p>}
    <p className="project-description">{project.description}</p>
    <ul className="tech-chips" aria-label="Technologies">
      {techList(project.technologies).map((tech) => (
        <li key={tech} className="tech-chip">{tech}</li>
      ))}
    </ul>
    {project.github && (
      <a
        className="project-link"
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View code for ${project.title} on GitHub (opens in a new tab)`}
      >
        View code <span aria-hidden="true">→</span>
      </a>
    )}
  </article>
);

const ProjectsDetails = ({ onNavigate }) => {
  return (
    <div className="projects-details">
      {/* WORK PROJECTS */}
      <h2 className="section-title">Professional Experience</h2>
      <div className="projects-list">
        {workProjects.map((project) => (
          <ProjectCard key={project.title} project={project} confidential={!project.github} />
        ))}
      </div>

      {/* PERSONAL PROJECTS */}
      <h2 className="section-title">Personal Projects</h2>
      <div className="projects-list">
        {personalProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}

        <div className="more-projects">
          <a
            href="https://github.com/sumanth-appu"
            target="_blank"
            rel="noopener noreferrer"
            className="more-projects-button"
          >
            View more on GitHub
          </a>
        </div>
      </div>

      <NextSection to="edu-skills" label="Skills" onNavigate={onNavigate} />
    </div>
  );
};

export default ProjectsDetails;
