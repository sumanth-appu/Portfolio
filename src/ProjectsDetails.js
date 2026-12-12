import React from "react";
import "./ProjectsDetails.css";
import SectionNav from "./SectionNav";

/*
  Content source of truth: the Dec 2026 résumé.
  Rules: the CodeEasyLabs product is not named; the hydration reminder's
  character is not named and has no download link; AI-assisted work is
  described as directing, reviewing and validating.
*/

/* =========================
   EXPERIENCE
========================= */

const experience = [
  {
    title: "CodeEasyLabs",
    meta: "AI Engineer (Contract) · Sep 2026 – Present",
    summary:
      "Multi-agent AI coding platform: LLM coding agents with automated design, QA, security and release gates.",
    bullets: [
      "Delivered 560+ commits across 230+ backlog tickets (Sep–Dec 2026) by running Claude Code sessions per ticket, reviewing the generated changes and validating them through the platform's test and gate pipeline.",
      "One of three designated test, merge and deployment engineers: run release gates, merge validated branches and deploy to the development environment; also act internally as a product owner.",
      "Built a customer container-release path to the client's registry that passes Trivy scanning (Debian 13 base, Node 22, vulnerable JWT library replaced with PyJWT).",
      "Added per-step deploy timing to the deployment agent, matched the Windows deploy script to the Linux one, fixed fresh-database startup errors and added reassignment of stalled approvals.",
      "Led a dark-theme overhaul of the React/TypeScript admin UI, worked on Jira integration, and wrote server architecture, SVN integration and ticketing MCP design documents.",
    ],
    technologies: "Python | React | TypeScript | Docker | Trivy | Claude Code | Jira",
    badge: "Confidential",
  },
  {
    title: "TechSparsha",
    meta: "Software Engineer · Oct 2024 – Aug 2026",
    bullets: [
      "SmartEMS (smart energy-meter management): built installation, validation and commissioning modules in AngularJS and PHP handling 5,000+ daily service requests, and integrated head-end system (HES) APIs for automated commissioning.",
      "Built multi-stage quality-control workflows with automated PDF and Excel reports, and an asset-profile view that brings consumer, transformer and feeder data into one screen.",
      "Bright City (streetlight and pole management): built React portal modules, QC services for survey validation, and backend APIs and database workflows across the installation lifecycle.",
    ],
    technologies: "AngularJS | PHP | React | JavaScript | SQL",
    badge: "Confidential",
  },
];

/* =========================
   FEATURED PROJECTS
========================= */

const featured = [
  {
    title: "Desktop Hydration Reminder (Windows)",
    meta: "2026 · Personal project",
    summary:
      "A Windows tray app my colleagues use every day to remember to drink water.",
    bullets: [
      "Took it from idea to v2.4.0 over 34 releases with AI-assisted development: I set the requirements, decided the scope and tested every release.",
      "An animated character walks on screen with a lip-synced voice prompt and confirm/snooze actions; it respects active hours and fullscreen apps and never replays missed reminders.",
      "Shipped with an installer; traced a \"missing reminders\" report to an unclean system restart using application logs and Windows event records.",
    ],
    technologies: "C# | WPF | .NET Framework 4.8 | Python asset tooling",
    badge: "In daily use",
  },
  {
    title: "Task Manager with MCP Server",
    meta: "Jun–Jul 2026 · Personal project",
    summary:
      "A full-stack task manager that Claude Desktop can drive in natural language.",
    bullets: [
      "Built with AI-assisted development; I owned the requirements and reviews, and the app reached 269 passing Jest and Vitest tests.",
      "Shipped an MCP server with 7 tools, 2 resources and 1 prompt, then added a LangGraph-based AI chat.",
      "Fixed audit findings: JWT secret exposure, missing refresh-token rotation and two ownership-check bypasses.",
    ],
    technologies: "React 19 | TypeScript | Express | PostgreSQL | Prisma | MCP | LangGraph",
    links: [{ label: "View code", url: "https://github.com/sumanth-appu/AI-TODO-app-" }],
  },
  {
    title: "Document Q&A with RAG",
    meta: "2026",
    summary:
      "Retrieval-augmented question answering over 75+ pages of documentation.",
    bullets: [
      "Indexed the documents in ChromaDB with sentence-transformer embeddings and generated grounded answers from the retrieved passages.",
      "Moved answer generation from a local Ollama/CodeGemma model to NVIDIA GLM-5.2 through an OpenAI-compatible API.",
    ],
    technologies: "Python | ChromaDB | sentence-transformers | NVIDIA GLM-5.2",
  },
  {
    title: "Nova – Voice Assistant",
    meta: "2026",
    summary:
      "A wake-word voice assistant that answers questions with a locally hosted model.",
    bullets: [
      "Listens for the wake word, runs built-in commands, and opens or closes apps by voice.",
      "Answers open questions with Phi-3 Mini running locally through Ollama, and shows an animated waveform overlay for listening, thinking and speaking.",
    ],
    technologies: "Python | SpeechRecognition | pyttsx3 | Ollama | CustomTkinter",
  },
];

/* =========================
   EARLIER PROJECTS
========================= */

const earlier = [
  {
    title: "GENEBAGS – Online Bag Shop",
    summary: "Full-stack e-commerce app with authentication, catalog and cart.",
    technologies: "Python (Flask) | MySQL | SASS",
    url: "https://github.com/sumanth-appu/GeneBag-DBMS_Project",
  },
  {
    title: "Movie Finder",
    summary: "Movie search in vanilla JavaScript against an external API.",
    technologies: "JavaScript | HTML | CSS",
    url: "https://github.com/sumanth-appu/Movie-Finder",
  },
  {
    title: "WebSocket Chat",
    summary: "Real-time chat on native WebSockets with a Node.js server.",
    technologies: "Node.js | JavaScript",
    url: "https://github.com/sumanth-appu/codeClause-Intrenship/tree/main/Websocket_chatApp",
  },
];

// "React | TypeScript" -> ["React", "TypeScript"]
const techList = (technologies) =>
  technologies.split("|").map((t) => t.trim()).filter(Boolean);

const TechChips = ({ technologies }) => (
  <ul className="tech-chips" aria-label="Technologies">
    {techList(technologies).map((tech) => (
      <li key={tech} className="tech-chip">{tech}</li>
    ))}
  </ul>
);

const ProjectCard = ({ project }) => (
  <article className="project-item">
    <div className="project-header">
      <h3>{project.title}</h3>
      {project.badge && <span className="project-badge">{project.badge}</span>}
    </div>
    {project.meta && <p className="project-meta">{project.meta}</p>}
    {project.summary && <p className="project-summary">{project.summary}</p>}
    {project.bullets && (
      <ul className="project-bullets">
        {project.bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
    )}
    <TechChips technologies={project.technologies} />
    {project.links && project.links.map((link) => (
      <a
        key={link.url}
        className="project-link"
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${link.label} for ${project.title} on GitHub (opens in a new tab)`}
      >
        {link.label} <span aria-hidden="true">→</span>
      </a>
    ))}
  </article>
);

const ProjectsDetails = ({ onNavigate }) => {
  return (
    <div className="projects-details">
      <h2 className="section-title">Experience</h2>
      <div className="projects-list">
        {experience.map((job) => <ProjectCard key={job.title} project={job} />)}
      </div>

      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-list">
        {featured.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>

      <h2 className="section-title">Earlier Projects</h2>
      <ul className="projects-list earlier-list">
        {earlier.map((project) => (
          <li key={project.title} className="earlier-item">
            <div className="earlier-text">
              <span className="earlier-title">{project.title}</span>
              <span className="earlier-summary">{project.summary}</span>
              <span className="earlier-tech">{techList(project.technologies).join(" · ")}</span>
            </div>
            <a
              className="earlier-link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View code for ${project.title} on GitHub (opens in a new tab)`}
            >
              Code <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>

      <SectionNav current="projects" onNavigate={onNavigate}>
        <a
          href="https://github.com/sumanth-appu"
          target="_blank"
          rel="noopener noreferrer"
          className="more-projects-button"
        >
          View more on GitHub
        </a>
      </SectionNav>
    </div>
  );
};

export default ProjectsDetails;
