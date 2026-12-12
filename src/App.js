// App.js
import React, { useState, useRef, useCallback, useEffect } from 'react';
import './App.css';

import HomeDetails from './HomeDetails';
import AboutDetails from './AboutDetails';
import ProjectsDetails from './ProjectsDetails';
import EduSkillsDetails from './SkillsDetails';
import ConnectDetails from './ConnectDetails';

const sections = [
    { id: 'home',       label: 'HOME',     name: 'Home',     hash: 'home',     component: HomeDetails },
    { id: 'projects',   label: 'PROJECTS', name: 'Projects', hash: 'projects', component: ProjectsDetails },
    { id: 'edu-skills', label: 'SKILLS',   name: 'Skills',   hash: 'skills',   component: EduSkillsDetails },
    { id: 'about',      label: 'ABOUT',    name: 'About',    hash: 'about',    component: AboutDetails },
    { id: 'connect',    label: 'CONNECT',  name: 'Connect',  hash: 'connect',  component: ConnectDetails },
];

const SECTION_IDS = sections.map(s => s.id);
const sectionById = (id) => sections.find(s => s.id === id);

// '#skills' -> 'edu-skills'; unknown or empty hash -> 'home'
const sectionFromHash = () => {
    const hash = window.location.hash.replace('#', '');
    return sections.find(s => s.hash === hash)?.id || 'home';
};

// matchMedia is missing in some environments (e.g. the jsdom test runner),
// so fall back to "no match" there.
const mediaMatches = (query) =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(query).matches;
const isDesktop = () => mediaMatches('(min-width: 1024px)');
const prefersReducedMotion = () => mediaMatches('(prefers-reduced-motion: reduce)');

// Desktop accordion bar. Only a collapsed bar is a button; an open bar is a
// labelled region, so its content is not read out as button text and clicks
// inside it never re-trigger the bar.
const MenuBar = ({ section, isActive, onOpen, onNavigate }) => {
    const { id, label, name, component: DetailsComponent } = section;

    if (isActive) {
        return (
            <div className={`bar ${id} expanded`} data-label={id === 'home' ? '' : label}>
                <div className="details" role="region" aria-label={name}>
                    <DetailsComponent onNavigate={onNavigate} />
                </div>
            </div>
        );
    }

    return (
        <div
            className={`bar ${id} collapsed`}
            role="button"
            tabIndex={0}
            aria-label={`Open ${name}`}
            onClick={() => onOpen(id)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpen(id);
                }
            }}
        >
            <span className="bar-label">{id === 'home' ? '' : label}</span>
        </div>
    );
};

const App = () => {
    const initialSection = sectionFromHash();
    const [activeBar, setActiveBar] = useState(initialSection);   // content rendered
    const [activeTab, setActiveTab] = useState(initialSection);   // rail tab highlight (updates immediately)
    const [animPhase, setAnimPhase] = useState('idle');           // 'idle' | 'exit' | 'enter'
    const [hasMore, setHasMore] = useState(false);                // mobile: more content below the fold
    const pendingSection = useRef(null);
    const isAnimatingRef = useRef(false);
    const triggerType = useRef('tap'); // 'tap' | 'swipe'

    const touchStartY = useRef(null);
    const touchStartTime = useRef(null);
    const swipeCooldown = useRef(false);
    const contentRef = useRef(null);
    const tabRefs = useRef({});

    // Switch section. pushHistory=false is used when reacting to Back/Forward.
    const navigateTo = useCallback((id, type = 'tap', pushHistory = true) => {
        if (id === activeTab || isAnimatingRef.current) return;

        if (pushHistory) {
            window.history.pushState(null, '', `#${sectionById(id).hash}`);
        }

        // Desktop has no section animation, and reduced-motion users get none:
        // switch directly so navigation never waits on an animationend event.
        if (isDesktop() || prefersReducedMotion()) {
            setActiveTab(id);
            setActiveBar(id);
            return;
        }

        isAnimatingRef.current = true;
        pendingSection.current = id;
        triggerType.current = type;
        setActiveTab(id);       // rail updates immediately for instant tap feedback
        setAnimPhase('exit');
    }, [activeTab]);

    const handleAnimEnd = useCallback(() => {
        if (animPhase === 'exit') {
            setActiveBar(pendingSection.current);
            setAnimPhase('enter');
        } else if (animPhase === 'enter') {
            setAnimPhase('idle');
            isAnimatingRef.current = false;
        }
    }, [animPhase]);

    // Browser Back/Forward walk through sections instead of leaving the site.
    useEffect(() => {
        const onPopState = () => {
            const id = sectionFromHash();
            isAnimatingRef.current = false;
            setAnimPhase('idle');
            setActiveTab(id);
            setActiveBar(id);
        };
        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, []);

    // Mobile: every section starts at the top, and the bottom fade shows only
    // when there is more to scroll.
    const updateHasMore = useCallback(() => {
        const el = contentRef.current;
        if (!el) return;
        setHasMore(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
    }, []);

    useEffect(() => {
        const el = contentRef.current;
        if (el) el.scrollTop = 0;
        updateHasMore();
    }, [activeBar, updateHasMore]);

    useEffect(() => {
        window.addEventListener('resize', updateHasMore);
        return () => window.removeEventListener('resize', updateHasMore);
    }, [updateHasMore]);

    // Rail keyboard support (ARIA tabs pattern): arrows, Home/End, Enter/Space.
    const handleRailKeyDown = (e, id) => {
        const idx = SECTION_IDS.indexOf(id);
        let target = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') target = SECTION_IDS[(idx + 1) % SECTION_IDS.length];
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') target = SECTION_IDS[(idx - 1 + SECTION_IDS.length) % SECTION_IDS.length];
        else if (e.key === 'Home') target = SECTION_IDS[0];
        else if (e.key === 'End') target = SECTION_IDS[SECTION_IDS.length - 1];
        else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigateTo(id);
            return;
        }
        if (target) {
            e.preventDefault();
            navigateTo(target);
            tabRefs.current[target]?.focus();
        }
    };

    const handleTouchStart = useCallback((e) => {
        touchStartY.current = e.touches[0].clientY;
        touchStartTime.current = Date.now();
    }, []);

    const handleTouchEnd = useCallback((e) => {
        if (touchStartY.current === null || swipeCooldown.current) return;

        const deltaY = touchStartY.current - e.changedTouches[0].clientY;
        const elapsed = Date.now() - touchStartTime.current;
        const velocity = Math.abs(deltaY) / elapsed;

        touchStartY.current = null;

        // Require intentional swipe: 50px+ travel AND 0.25px/ms velocity
        if (Math.abs(deltaY) < 50 || velocity < 0.25) return;

        const el = contentRef.current;
        const atTop = !el || el.scrollTop <= 2;
        const atBottom = !el || (el.scrollTop + el.clientHeight >= el.scrollHeight - 2);

        const idx = SECTION_IDS.indexOf(activeTab);

        if (deltaY > 0 && atBottom && idx < SECTION_IDS.length - 1) {
            // Swipe up at bottom boundary → next section
            swipeCooldown.current = true;
            setTimeout(() => { swipeCooldown.current = false; }, 700);
            navigateTo(SECTION_IDS[idx + 1], 'swipe');
        } else if (deltaY < 0 && atTop && idx > 0) {
            // Swipe down at top boundary → previous section
            swipeCooldown.current = true;
            setTimeout(() => { swipeCooldown.current = false; }, 700);
            navigateTo(SECTION_IDS[idx - 1], 'swipe');
        }
    }, [activeTab, navigateTo]);

    useEffect(() => {
      const el = contentRef.current;
      if (!el) return;
      el.addEventListener('touchstart', handleTouchStart, { passive: true });
      el.addEventListener('touchend', handleTouchEnd, { passive: true });
      return () => {
        el.removeEventListener('touchstart', handleTouchStart);
        el.removeEventListener('touchend', handleTouchEnd);
      };
    }, [handleTouchStart, handleTouchEnd]);

    const isTap = triggerType.current === 'tap';
    const animClass =
      animPhase === 'exit'  ? (isTap ? 'anim-exit'        : 'anim-exit-smooth') :
      animPhase === 'enter' ? (isTap ? 'anim-enter'       : 'anim-enter-smooth') :
      '';

    const ActiveComponent = sectionById(activeBar)?.component;

    return (
        <>
            {/* Desktop accordion — hidden at < 1024px via CSS */}
            <div className="container">
                {sections.map(section => (
                    <MenuBar
                        key={section.id}
                        section={section}
                        isActive={activeBar === section.id}
                        onOpen={navigateTo}
                        onNavigate={navigateTo}
                    />
                ))}
            </div>

            {/* Mobile side rail — hidden at >= 1024px via CSS */}
            <div className="mobile-container">
                <div className={`mobile-content-wrap${hasMore ? ' has-more' : ''}`}>
                    <div
                        className={`mobile-content ${activeBar} ${animClass}`}
                        ref={contentRef}
                        role="tabpanel"
                        id="section-panel"
                        aria-labelledby={`tab-${activeTab}`}
                        onAnimationEnd={handleAnimEnd}
                        onScroll={updateHasMore}
                    >
                        {ActiveComponent && <ActiveComponent onNavigate={navigateTo} />}
                    </div>
                    <div className="scroll-fade" aria-hidden="true" />
                </div>
                <nav
                    className="mobile-rail"
                    role="tablist"
                    aria-label="Portfolio sections"
                    aria-orientation="vertical"
                >
                    {sections.map(({ id, label }) => (
                        <div
                            key={id}
                            id={`tab-${id}`}
                            ref={el => { tabRefs.current[id] = el; }}
                            className={`rail-tab ${id}${activeTab === id ? ' active' : ''}`}
                            role="tab"
                            aria-selected={activeTab === id}
                            aria-controls="section-panel"
                            tabIndex={activeTab === id ? 0 : -1}
                            onClick={() => navigateTo(id)}
                            onKeyDown={(e) => handleRailKeyDown(e, id)}
                        >
                            <span className="rail-tab-label">{label}</span>
                        </div>
                    ))}
                </nav>
            </div>
        </>
    );
};

export default App;
