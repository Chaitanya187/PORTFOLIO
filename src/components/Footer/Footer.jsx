import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiClipboardCheck } from 'react-icons/hi';
import { useMagneticHover, GradientText } from '../Animations/AnimationHooks';
import LogoLoop from '../LogoLoop/LogoLoop';
import './Footer.css';

const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com/Chaitanya187', label: 'GitHub' },
    { icon: <FaLinkedin />, href: 'https://linkedin.com/in/perumalla-chaitanya-sai-charan', label: 'LinkedIn' },
];

const footerMarqueeItems = [
    { node: <span>C++</span>, title: 'C++' },
    { node: <span>C</span>, title: 'C' },
    { node: <span>Java</span>, title: 'Java' },
    { node: <span>Python</span>, title: 'Python' },
    { node: <span>Git / GitHub</span>, title: 'Git / GitHub' },
    { node: <span>Linux</span>, title: 'Linux' },
    { node: <span>Docker</span>, title: 'Docker' },
    { node: <span>PostgreSQL</span>, title: 'PostgreSQL' },
    { node: <span>PyTorch</span>, title: 'PyTorch' },
    { node: <span>RDKit</span>, title: 'RDKit' },
    { node: <span>Pandas</span>, title: 'Pandas' },
    { node: <span>FastAPI</span>, title: 'FastAPI' },
];

function MagneticSocial({ icon, href, label }) {
    const magnetic = useMagneticHover(0.3);
    return (
        <motion.a
            ref={magnetic.ref}
            style={magnetic.style}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label={label}
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400 }}
        >
            {icon}
        </motion.a>
    );
}

function MagneticEmailButton({ onCopy }) {
    const magnetic = useMagneticHover(0.3);
    return (
        <motion.button
            ref={magnetic.ref}
            style={magnetic.style}
            onClick={onCopy}
            className="footer__social-link"
            aria-label="Copy Email"
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400 }}
        >
            <FaEnvelope />
        </motion.button>
    );
}

function FooterToast({ visible }) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="footer-toast"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                >
                    <HiClipboardCheck className="footer-toast__icon" />
                    <span>Copied to clipboard: <strong>chaitanya897711@gmail.com</strong></span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default function Footer() {
    const [showToast, setShowToast] = useState(false);

    const handleCopyEmail = useCallback(() => {
        navigator.clipboard.writeText('chaitanya897711@gmail.com').then(() => {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2500);
        });
    }, []);

    return (
        <footer className="footer">
            <div className="footer__glow" />

            {/* Marquee Band */}
            <div className="footer__marquee-band">
                <LogoLoop
                    logos={footerMarqueeItems}
                    speed={60}
                    direction="left"
                    logoHeight={18}
                    gap={40}
                    pauseOnHover
                    scaleOnHover
                    fadeOut
                    fadeOutColor="#050510"
                />
            </div>

            <div className="footer__container">
                <motion.div
                    className="footer__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="footer__brand">
                        <motion.span
                            className="footer__logo"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        >
                            ⟐
                        </motion.span>
                        <span className="footer__name">
                            <GradientText colors={['#7c3aed', '#06b6d4', '#7c3aed']}>Chaitanya</GradientText>
                        </span>
                    </div>

                    <p className="footer__tagline">
                        Building the future, one line of code at a time.
                    </p>

                    <div className="footer__socials">
                        {socialLinks.map((link, i) => (
                            <MagneticSocial key={i} {...link} />
                        ))}
                        <MagneticEmailButton onCopy={handleCopyEmail} />
                    </div>

                    <div className="footer__divider" />

                    <p className="footer__copyright">
                        © {new Date().getFullYear()} Chaitanya.
                    </p>
                </motion.div>
            </div>

            <FooterToast visible={showToast} />
        </footer>
    );
}
