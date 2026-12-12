// ContactDetails.js
import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faCopy, faCheck, faFileArrowDown, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import './ContactDetails.css';

const EMAIL = 'sumanthappu@outlook.com';
const RESUME_URL = `${process.env.PUBLIC_URL}/Sumanth_Akshali_Resume.pdf`;

// Copy with the Clipboard API, falling back to a hidden textarea where the API
// is unavailable (older browsers, non-secure contexts).
const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'absolute';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
};

const ContactDetails = () => {
    const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'failed'
    const resetTimer = useRef(null);

    useEffect(() => () => clearTimeout(resetTimer.current), []);

    const handleCopy = async () => {
        try {
            await copyText(EMAIL);
            setCopyState('copied');
        } catch {
            setCopyState('failed');
        }
        clearTimeout(resetTimer.current);
        resetTimer.current = setTimeout(() => setCopyState('idle'), 2000);
    };

    return (
        <div className="contact-details">
            <h1>Let's Connect</h1>
            <p className="connect-tagline">Open to AI engineering and full-stack roles, freelance work, and conversations.</p>
            <p className="connect-location">
                <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" /> Bengaluru, India
                <span className="connect-sep" aria-hidden="true"> · </span>
                Currently AI Engineer at CodeEasyLabs
            </p>

            <div className="email-section">
                <span className="email-address">{EMAIL}</span>
                <div className="email-actions">
                    <a href={`mailto:${EMAIL}`} className="email-button">
                        <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /> Email me
                    </a>
                    <button type="button" className="email-button copy-button" onClick={handleCopy}>
                        <FontAwesomeIcon icon={copyState === 'copied' ? faCheck : faCopy} aria-hidden="true" />{' '}
                        {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy address'}
                    </button>
                </div>
                <span className="visually-hidden" role="status" aria-live="polite">
                    {copyState === 'copied' ? 'Email address copied' : ''}
                </span>
            </div>

            <a className="resume-link" href={RESUME_URL} download>
                <FontAwesomeIcon icon={faFileArrowDown} aria-hidden="true" /> Download résumé (PDF)
            </a>

            <div className="social-media-section">
                <h2>Find me on</h2>
                <div className="social-icons">
                    <a
                        href="https://www.linkedin.com/in/akshali-sumanth-64296827a"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile (opens in a new tab)"
                        title="LinkedIn"
                    >
                        <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
                    </a>
                    <a
                        href="https://github.com/sumanth-appu"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile (opens in a new tab)"
                        title="GitHub"
                    >
                        <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ContactDetails;
