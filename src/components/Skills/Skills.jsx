import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useCallback, useState } from 'react';
import { FaPython, FaDocker, FaGitAlt, FaLinux, FaJava, FaUsers } from 'react-icons/fa';
import { SiCplusplus, SiC, SiPostgresql } from 'react-icons/si';
import { HiLightningBolt, HiUserGroup, HiCog } from 'react-icons/hi';
import { LetterPullUp } from '../Animations/AnimationHooks';
import { gsap } from 'gsap';
import './Skills.css';

const skillCategories = [
    {
        title: 'Languages',
        gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
        glowColor: '124, 58, 237',
        skills: [
            { name: 'C++', icon: <SiCplusplus />, level: 90 },
            { name: 'Python', icon: <FaPython />, level: 88 },
            { name: 'C', icon: <SiC />, level: 85 },
            { name: 'Java', icon: <FaJava />, level: 85 },
        ],
    },
    {
        title: 'Tools & Platforms',
        gradient: 'linear-gradient(135deg, #06b6d4, #67e8f9)',
        glowColor: '6, 182, 212',
        skills: [
            { name: 'Git & GitHub', icon: <FaGitAlt />, level: 90 },
            { name: 'Linux', icon: <FaLinux />, level: 82 },
            { name: 'Docker', icon: <FaDocker />, level: 80 },
            { name: 'PostgreSQL', icon: <SiPostgresql />, level: 78 },
        ],
    },
    {
        title: 'Soft Skills',
        gradient: 'linear-gradient(135deg, #f43f5e, #fb923c)',
        glowColor: '244, 63, 94',
        skills: [
            { name: 'Team Player', icon: <FaUsers />, level: 92 },
            { name: 'Adaptability', icon: <HiLightningBolt />, level: 90 },
            { name: 'Leadership', icon: <HiUserGroup />, level: 88 },
            { name: 'Multi-Tasker', icon: <HiCog />, level: 85 },
        ],
    },
];

function BentoSkillCard({ category, index, isInView }) {
    const cardRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = useCallback((e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--glow-x', `${x}%`);
        card.style.setProperty('--glow-y', `${y}%`);

        // Tilt effect
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((e.clientY - rect.top - centerY) / centerY) * -5;
        const rotateY = ((e.clientX - rect.left - centerX) / centerX) * 5;
        gsap.to(card, {
            rotateX, rotateY,
            duration: 0.3,
            ease: 'power2.out',
            transformPerspective: 1000
        });
    }, []);

    const handleMouseLeave = useCallback(() => {
        const card = cardRef.current;
        if (!card) return;
        setIsHovered(false);
        gsap.to(card, {
            rotateX: 0, rotateY: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    }, []);

    return (
        <motion.div
            ref={cardRef}
            className={`bento-card bento-card--${index}`}
            style={{ '--glow-color': category.glowColor }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
        >
            {/* Glow border effect */}
            <div className="bento-card__glow-border" />

            <div className="bento-card__header">
                <div className="bento-card__category-line" style={{ background: category.gradient }} />
                <h3 className="bento-card__title">{category.title}</h3>
            </div>

            <div className="bento-card__skills">
                {category.skills.map((skill, skillIdx) => (
                    <motion.div
                        key={skillIdx}
                        className="bento-skill"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: index * 0.15 + skillIdx * 0.08 }}
                        whileHover={{ x: 4 }}
                    >
                        <div className="bento-skill__info">
                            <motion.span
                                className="bento-skill__icon"
                                style={{ background: category.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                                whileHover={{ scale: 1.3, rotate: 10 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                            >
                                {skill.icon}
                            </motion.span>
                            <span className="bento-skill__name">{skill.name}</span>
                            <span className="bento-skill__level">{skill.level}%</span>
                        </div>
                        <div className="bento-skill__bar">
                            <motion.div
                                className="bento-skill__bar-fill"
                                style={{ background: category.gradient }}
                                initial={{ width: 0 }}
                                animate={isInView ? { width: `${skill.level}%` } : {}}
                                transition={{ duration: 1.2, delay: index * 0.15 + skillIdx * 0.08 + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Floating particles on hover */}
            {isHovered && (
                <div className="bento-card__particles">
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="bento-particle"
                            style={{ background: `rgba(${category.glowColor}, 0.6)` }}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                                scale: [0, 1, 0],
                                opacity: [0, 0.8, 0],
                                x: (Math.random() - 0.5) * 100,
                                y: (Math.random() - 0.5) * 100,
                            }}
                            transition={{ duration: 1.5 + Math.random(), repeat: Infinity, delay: i * 0.2 }}
                        />
                    ))}
                </div>
            )}
        </motion.div>
    );
}

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    // Global spotlight effect
    const gridRef = useRef(null);
    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const handleMouseMove = (e) => {
            const cards = grid.querySelectorAll('.bento-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
                const maxDist = 300;
                const intensity = Math.max(0, 1 - distance / maxDist);
                card.style.setProperty('--glow-x', `${x}%`);
                card.style.setProperty('--glow-y', `${y}%`);
                card.style.setProperty('--glow-intensity', intensity.toString());
            });
        };

        document.addEventListener('mousemove', handleMouseMove);
        return () => document.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section id="skills" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Expertise</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Skills & Technologies" />
                    </h2>
                    <p className="section-subtitle">
                        Technologies and tools I've worked with and continuously improve upon
                    </p>
                </motion.div>

                <div className="bento-grid" ref={gridRef}>
                    {skillCategories.map((category, catIdx) => (
                        <BentoSkillCard key={catIdx} category={category} index={catIdx} isInView={isInView} />
                    ))}
                </div>
            </div>
        </section>
    );
}
