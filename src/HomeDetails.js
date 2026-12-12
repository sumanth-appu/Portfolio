import React, { useState, useEffect } from 'react';
import './HomeDetails.css';
import logo from './Resources/logo.png';

// Aligned with the Dec 2026 resume headline.
const roles = [
  "AI Engineer",
  "Full-Stack Developer",
  "Agent Orchestration",
];

const name = "Sumanth Akshali";
const RESUME_URL = `${process.env.PUBLIC_URL}/Sumanth_Akshali_Resume.pdf`;

const reducedMotion = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HomeDetails = ({ onNavigate }) => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(() => (reducedMotion() ? roles[0].length : 0));
    const [isDeleting, setIsDeleting] = useState(false);
    const [animate] = useState(() => !reducedMotion());

    useEffect(() => {
        if (!animate) return undefined;

        const role = roles[roleIndex];
        const handleType = () => {
            if (isDeleting) {
                if (charIndex > 0) {
                    setCharIndex(c => c - 1);
                } else {
                    setIsDeleting(false);
                    setRoleIndex(i => (i + 1) % roles.length);
                }
            } else if (charIndex < role.length) {
                setCharIndex(c => c + 1);
            } else {
                setIsDeleting(true);
            }
        };

        // Pause on the finished word so it can be read.
        const fullyTyped = !isDeleting && charIndex === role.length;
        const delay = fullyTyped ? 1800 : isDeleting ? 50 : 110;
        const timer = setTimeout(handleType, delay);
        return () => clearTimeout(timer);
    }, [animate, charIndex, isDeleting, roleIndex]);

    const currentRole = roles[roleIndex].substring(0, charIndex);

    return (
        <div className="home-details">
            <img src={logo} alt="Sumanth Akshali logo" className="logo" />
            <h1 className="name">{name}</h1>
            <h2 className="subheading">
                {/* Screen readers get the full list once instead of every typed letter. */}
                <span className="visually-hidden">{roles.join(', ')}</span>
                <span className={`typed-role${animate ? '' : ' static'}`} aria-hidden="true">{currentRole}</span>
            </h2>
            <p className="home-intro">
                I build AI-assisted developer tools, LLM apps and full-stack products.
            </p>

            <div className="home-cta">
                {onNavigate && (
                    <button type="button" className="cta-button primary" onClick={() => onNavigate('projects')}>
                        View my work
                    </button>
                )}
                <a className="cta-button secondary" href={RESUME_URL} download>
                    Download résumé
                </a>
            </div>
        </div>
    );
};

export default HomeDetails;
