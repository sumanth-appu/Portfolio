import React, { useRef, useState } from 'react';
import './AboutPage.css';
import profile from './Resources/Appu.webp';
import logo from './Resources/logo-flip.webp';
import SectionNav from './SectionNav';

// Newest first. Kept short: role, place, one plain line about the work.
const journey = [
  {
    years: "2026 – Now",
    role: "AI Engineer",
    place: "CodeEasyLabs",
    note: "I test, release and improve an AI coding platform.",
  },
  {
    years: "2024 – 2026",
    role: "Software Engineer",
    place: "TechSparsha",
    note: "I built smart energy-meter and streetlight management systems.",
  },
  {
    years: "2020 – 2024",
    role: "B.E., Information Science",
    place: "Acharya Institute of Technology, Bengaluru",
    note: "CGPA 7.89. My final-year project was funded by KSCST.",
  },
];

const AboutPage = ({ onNavigate }) => {
  // Hover and keyboard focus flip it through CSS; taps (touch screens have no
  // hover) toggle this pressed state instead.
  const [flipped, setFlipped] = useState(false);
  // Mouse users already get the hover flip, so a mouse click shouldn't pin it.
  const pointerType = useRef('');
  const handleClick = () => {
    if (pointerType.current !== 'mouse') setFlipped((f) => !f);
    pointerType.current = '';
  };

  return (
    <div className="about-container">
      <div className="profile-pic">
        <button
          type="button"
          className={`flip-card${flipped ? ' flipped' : ''}`}
          aria-pressed={flipped}
          aria-label="Flip photo to show logo"
          onPointerDown={(e) => { pointerType.current = e.pointerType; }}
          onClick={handleClick}
        >
          <span className="flip-card-inner">
            <span className="flip-face flip-front">
              <img src={profile} alt="Sumanth Akshali" />
            </span>
            <span className="flip-face flip-back">
              <img src={logo} alt="Sumanth Akshali logo" />
            </span>
          </span>
        </button>
      </div>

      <div className="info">
        <h1>Sumanth Akshali</h1>
        <p className="about-headline">AI Engineer · Bengaluru, India</p>

        <p>
          I build AI-powered tools and full-stack web apps, and I like designing
          them too. The logo on this site is mine.
        </p>
        <p>
          Outside work I build small products of my own. My favourite is a desktop
          water reminder that my colleagues now use every day.
        </p>

        <div className="journey">
          <h2>My journey</h2>
          <ol className="journey-list">
            {journey.map((step) => (
              <li key={step.years} className="journey-item">
                <span className="journey-years">{step.years}</span>
                <div className="journey-body">
                  <span className="journey-role">
                    {step.role} <span className="journey-place">· {step.place}</span>
                  </span>
                  <span className="journey-note">{step.note}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

      </div>

      {/* Full card width, under both the photo and the text. */}
      <SectionNav current="about" onNavigate={onNavigate} />
    </div>
  );
};

export default AboutPage;
