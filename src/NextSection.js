import React from 'react';
import './NextSection.css';

// "Next: Skills →" link shown at the end of a section. It also tells mobile
// visitors that the portfolio continues beyond the current section.
const NextSection = ({ to, label, onNavigate }) => {
    if (!onNavigate) return null;
    return (
        <div className="next-section">
            <button type="button" className="next-section-button" onClick={() => onNavigate(to)}>
                Next: {label} <span aria-hidden="true">→</span>
            </button>
        </div>
    );
};

export default NextSection;
