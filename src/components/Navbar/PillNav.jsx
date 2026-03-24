import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import './PillNav.css';

const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'training', label: 'Training' },
    { id: 'certifications', label: 'Certs' },
    { id: 'achievements', label: 'Achieve' },
    { id: 'education', label: 'Edu' },
    { id: 'resume', label: 'Resume' },
];

const PillNav = ({
    ease = 'power3.easeOut',
    baseColor = 'rgba(10, 10, 30, 0.45)',
    pillColor = 'rgba(255, 255, 255, 0.06)',
    hoveredPillTextColor = '#ffffff',
    pillTextColor = 'rgba(255,255,255,0.7)',
}) => {
    const resolvedPillTextColor = pillTextColor ?? baseColor;
    const [active, setActive] = useState('hero');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const circleRefs = useRef([]);
    const tlRefs = useRef([]);
    const activeTweenRefs = useRef([]);
    const logoImgRef = useRef(null);
    const logoTweenRef = useRef(null);
    const hamburgerRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const navItemsRef = useRef(null);
    const logoRef = useRef(null);

    // Scroll spy – highlight active section
    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 150;
            for (let i = navLinks.length - 1; i >= 0; i--) {
                const el = document.getElementById(navLinks[i].id);
                if (el && el.offsetTop <= scrollPos) {
                    setActive(navLinks[i].id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // GSAP layout for pill hover circles
    useEffect(() => {
        const layout = () => {
            circleRefs.current.forEach((circle, index) => {
                if (!circle?.parentElement) return;

                const pill = circle.parentElement;
                const rect = pill.getBoundingClientRect();
                const { width: w, height: h } = rect;
                const R = ((w * w) / 4 + h * h) / (2 * h);
                const D = Math.ceil(2 * R) + 2;
                const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
                const originY = D - delta;

                circle.style.width = `${D}px`;
                circle.style.height = `${D}px`;
                circle.style.bottom = `-${delta}px`;

                gsap.set(circle, {
                    xPercent: -50,
                    scale: 0,
                    transformOrigin: `50% ${originY}px`,
                });

                const label = pill.querySelector('.pill-label');
                const hoverLabel = pill.querySelector('.pill-label-hover');

                if (label) gsap.set(label, { y: 0 });
                if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 });

                tlRefs.current[index]?.kill();
                const tl = gsap.timeline({ paused: true });

                tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: 'auto' }, 0);
                if (label) {
                    tl.to(label, { y: -(h + 8), duration: 2, ease, overwrite: 'auto' }, 0);
                }
                if (hoverLabel) {
                    gsap.set(hoverLabel, { y: Math.ceil(h + 100), opacity: 0 });
                    tl.to(hoverLabel, { y: 0, opacity: 1, duration: 2, ease, overwrite: 'auto' }, 0);
                }

                tlRefs.current[index] = tl;
            });
        };

        layout();
        window.addEventListener('resize', layout);
        if (document.fonts?.ready) {
            document.fonts.ready.then(layout).catch(() => { });
        }

        const menu = mobileMenuRef.current;
        if (menu) {
            gsap.set(menu, { visibility: 'hidden', opacity: 0, scaleY: 1 });
        }

        // Initial load animation
        const logo = logoRef.current;
        const navItems = navItemsRef.current;

        if (logo) {
            gsap.set(logo, { scale: 0 });
            gsap.to(logo, { scale: 1, duration: 0.6, ease });
        }
        if (navItems) {
            gsap.set(navItems, { width: 0, overflow: 'hidden' });
            gsap.to(navItems, { width: 'auto', duration: 0.6, ease });
        }

        return () => window.removeEventListener('resize', layout);
    }, [ease]);

    const handleEnter = useCallback(
        (i) => {
            const tl = tlRefs.current[i];
            if (!tl) return;
            activeTweenRefs.current[i]?.kill();
            activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
                duration: 0.3,
                ease,
                overwrite: 'auto',
            });
        },
        [ease]
    );

    const handleLeave = useCallback(
        (i) => {
            const tl = tlRefs.current[i];
            if (!tl) return;
            activeTweenRefs.current[i]?.kill();
            activeTweenRefs.current[i] = tl.tweenTo(0, {
                duration: 0.2,
                ease,
                overwrite: 'auto',
            });
        },
        [ease]
    );

    const handleLogoEnter = () => {
        const img = logoImgRef.current;
        if (!img) return;
        logoTweenRef.current?.kill();
        gsap.set(img, { rotate: 0 });
        logoTweenRef.current = gsap.to(img, {
            rotate: 360,
            duration: 0.2,
            ease,
            overwrite: 'auto',
        });
    };

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            const offset = 100; // nav bar height + breathing room
            const top = el.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
            setIsMobileMenuOpen(false);

            // Close mobile menu with animation
            const menu = mobileMenuRef.current;
            if (menu) {
                gsap.to(menu, {
                    opacity: 0,
                    y: 10,
                    duration: 0.2,
                    ease,
                    onComplete: () => gsap.set(menu, { visibility: 'hidden' }),
                });
            }

            // Reset hamburger
            const hamburger = hamburgerRef.current;
            if (hamburger) {
                const lines = hamburger.querySelectorAll('.hamburger-line');
                gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
                gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
            }
        }
    };

    const toggleMobileMenu = () => {
        const newState = !isMobileMenuOpen;
        setIsMobileMenuOpen(newState);

        const hamburger = hamburgerRef.current;
        const menu = mobileMenuRef.current;

        if (hamburger) {
            const lines = hamburger.querySelectorAll('.hamburger-line');
            if (newState) {
                gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.3, ease });
                gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.3, ease });
            } else {
                gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
                gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
            }
        }

        if (menu) {
            if (newState) {
                gsap.set(menu, { visibility: 'visible' });
                gsap.fromTo(
                    menu,
                    { opacity: 0, y: 10, scaleY: 1 },
                    { opacity: 1, y: 0, scaleY: 1, duration: 0.3, ease, transformOrigin: 'top center' }
                );
            } else {
                gsap.to(menu, {
                    opacity: 0,
                    y: 10,
                    scaleY: 1,
                    duration: 0.2,
                    ease,
                    transformOrigin: 'top center',
                    onComplete: () => gsap.set(menu, { visibility: 'hidden' }),
                });
            }
        }
    };

    const cssVars = {
        '--base': baseColor,
        '--pill-bg': pillColor,
        '--hover-text': hoveredPillTextColor,
        '--pill-text': resolvedPillTextColor,
    };

    return (
        <div className="pill-nav-container">
            <nav className="pill-nav" aria-label="Primary" style={cssVars}>
                {/* Logo */}
                <a
                    className="pill-logo"
                    href="#hero"
                    aria-label="Home"
                    onMouseEnter={handleLogoEnter}
                    onClick={(e) => {
                        e.preventDefault();
                        scrollTo('hero');
                    }}
                    ref={(el) => {
                        logoRef.current = el;
                    }}
                >
                    <span className="pill-logo__text" ref={logoImgRef}>
                        ⟐
                    </span>
                </a>

                {/* Desktop nav items */}
                <div className="pill-nav-items desktop-only" ref={navItemsRef}>
                    <ul className="pill-list" role="menubar">
                        {navLinks.map((link, i) => (
                            <li key={link.id} role="none">
                                <a
                                    role="menuitem"
                                    href={`#${link.id}`}
                                    className={`pill${active === link.id ? ' is-active' : ''}`}
                                    aria-label={link.label}
                                    onMouseEnter={() => handleEnter(i)}
                                    onMouseLeave={() => handleLeave(i)}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollTo(link.id);
                                    }}
                                >
                                    <span
                                        className="hover-circle"
                                        aria-hidden="true"
                                        ref={(el) => {
                                            circleRefs.current[i] = el;
                                        }}
                                    />
                                    <span className="label-stack">
                                        <span className="pill-label">{link.label}</span>
                                        <span className="pill-label-hover" aria-hidden="true">
                                            {link.label}
                                        </span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mobile hamburger */}
                <button
                    className="mobile-menu-button mobile-only"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                    ref={hamburgerRef}
                >
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                </button>
            </nav>

            {/* Mobile menu popover */}
            <div className="mobile-menu-popover mobile-only" ref={mobileMenuRef} style={cssVars}>
                <ul className="mobile-menu-list">
                    {navLinks.map((link) => (
                        <li key={`mobile-${link.id}`}>
                            <a
                                href={`#${link.id}`}
                                className={`mobile-menu-link${active === link.id ? ' is-active' : ''}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo(link.id);
                                }}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default PillNav;
