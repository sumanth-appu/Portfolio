import React from 'react';
import './SectionNav.css';

// Section order, shared by every section's ← / → buttons.
const ORDER = [
    { id: 'home',       name: 'Home' },
    { id: 'projects',   name: 'Projects' },
    { id: 'edu-skills', name: 'Skills' },
    { id: 'about',      name: 'About' },
    { id: 'connect',    name: 'Connect' },
];

// Arrow-only ← / → buttons at the end of a section: ← at the left edge, → at
// the right edge, on the same line as the section's closing button when there
// is one (passed as children, e.g. "View more on GitHub"), which sits centred. The section name is not shown,
// only given to screen readers through aria-label. Home and Connect (first and
// last) don't use it.
const SectionNav = ({ current, onNavigate, children }) => {
    if (!onNavigate) return null;
    const i = ORDER.findIndex((s) => s.id === current);
    if (i === -1) return null;
    const prev = ORDER[i - 1];
    const next = ORDER[i + 1];

    return (
        <nav className="section-nav" aria-label="Section navigation">
            {prev ? (
                <button
                    type="button"
                    className="section-nav-button prev"
                    onClick={() => onNavigate(prev.id)}
                    aria-label={`Previous section: ${prev.name}`}
                >
                    <span aria-hidden="true">←</span>
                </button>
            ) : <span className="section-nav-spacer" />}
            {children && <div className="section-nav-middle">{children}</div>}
            {next ? (
                <button
                    type="button"
                    className="section-nav-button next"
                    onClick={() => onNavigate(next.id)}
                    aria-label={`Next section: ${next.name}`}
                >
                    <span aria-hidden="true">→</span>
                </button>
            ) : <span className="section-nav-spacer" />}
        </nav>
    );
};

export default SectionNav;
