import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import { HiArrowDown, HiMail, HiClipboardCheck } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { BlurText, useMagneticHover } from '../Animations/AnimationHooks';
import Particles from '../Particles/Particles';
import profileImg from '../../assets/profile.jpeg';
import './Hero.css';

function MagneticButton({ children, className, onClick, href }) {
    const magnetic = useMagneticHover(0.25);
    const Tag = onClick ? motion.button : motion.a;
    return (
        <Tag
            ref={magnetic.ref}
            style={magnetic.style}
            {...(href && { href })}
            {...(onClick && { onClick })}
            className={className}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </Tag>
    );
}

function MagneticSocialLink({ children, href }) {
    const magnetic = useMagneticHover(0.4);
    return (
        <motion.a
            ref={magnetic.ref}
            style={magnetic.style}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
        >
            {children}
        </motion.a>
    );
}

function CopyToast({ visible }) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="copy-toast"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                >
                    <HiClipboardCheck className="copy-toast__icon" />
                    <span>Copied to clipboard: <strong>chaitanya897711@gmail.com</strong></span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default function Hero() {
    const sectionRef = useRef(null);
    const [showToast, setShowToast] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 60]);
    const smoothY = useSpring(contentY, { damping: 30, stiffness: 100 });

    const handleCopyEmail = useCallback(() => {
        navigator.clipboard.writeText('chaitanya897711@gmail.com').then(() => {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2500);
        });
    }, []);

    return (
        <section id="hero" className="hero" ref={sectionRef}>
            <Particles
                particleCount={80}
                particleSpread={10}
                speed={0.05}
                particleColors={['#7c3aed', '#06b6d4', '#f43f5e']}
                moveParticlesOnHover={false}
                alphaParticles
                particleBaseSize={80}
                sizeRandomness={1}
                cameraDistance={22}
            />

            <motion.div className="hero__content hero__content--split" style={{ opacity: contentOpacity, y: smoothY }}>
                <div className="hero__text-side">
                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        Hi, I'm
                    </motion.h1>
                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <span className="hero__name-gradient">Perumalla Chaitanya</span>
                    </motion.h1>
                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                    >
                        <span className="hero__name-gradient">Sai Charan</span>
                    </motion.h1>

                    <motion.div
                        className="hero__subtitle-wrap"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 1.0 }}
                    >
                        <p className="hero__subtitle">
                            <BlurText
                                text="A Computer Science undergraduate skilled in C++, C, Java, and Python. Experienced in building high-performance data pipelines, real-time monitors, and AI-driven solutions."
                                delay={1.1}
                            />
                        </p>
                    </motion.div>

                    <motion.div
                        className="hero__actions"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.4 }}
                    >
                        <MagneticButton href="#projects" className="btn-primary hero__btn-glow">
                            View Projects <HiArrowDown />
                        </MagneticButton>
                        <MagneticButton onClick={handleCopyEmail} className="btn-outline">
                            <HiMail /> Get In Touch
                        </MagneticButton>
                    </motion.div>

                    <motion.div
                        className="hero__socials"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7, delay: 1.6 }}
                    >
                        <MagneticSocialLink href="https://github.com/Chaitanya187">
                            <FaGithub />
                        </MagneticSocialLink>
                        <MagneticSocialLink href="https://linkedin.com/in/perumalla-chaitanya-sai-charan">
                            <FaLinkedin />
                        </MagneticSocialLink>
                    </motion.div>
                </div>

                {/* Profile Image Component */}
                <motion.div 
                    className="hero__profile-container"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
                >
                    {/* Profile Image */}
                    <div className="hero__profile-image-wrap">
                        <img src={profileImg} alt="Perumalla Chaitanya Sai Charan" className="hero__profile-image" />
                    </div>
                </motion.div>
            </motion.div>

            <CopyToast visible={showToast} />
        </section>
    );
}
