import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { useTiltCard, LetterPullUp } from '../Animations/AnimationHooks';
import BorderGlow from '../BorderGlow/BorderGlow';
import LogoLoop from '../LogoLoop/LogoLoop';
import {
    SiCplusplus, SiC, SiPostgresql, SiPython, SiFastapi, SiPytorch,
    SiPandas, SiDocker, SiGit, SiLinux
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import './Projects.css';

const projects = [
    {
        title: 'FireWatcher – Real-Time Global Forest Fire Monitoring',
        description: 'Developed a high-performance, low-latency monitoring system that aggregated and visualized ~50,000+ geospatial records per hour in real time, powering an interactive dashboard for global wildfire tracking across 6+ regions. Built a scalable, automated data-processing pipeline running on a 10-minute refresh cycle, sanitizing 5K–12K incoming data points per batch and applying unsupervised ML algorithms, which improved fire-cluster detection accuracy by ~18%.',
        tags: ['PostgreSQL', 'PostGIS', 'Pandas', 'Leaflet.js', 'Nasa Firms API', 'FastAPI', 'Python'],
        gradient: 'linear-gradient(135deg, #f59e0b, #f43f5e)',
        glowColors: ['#f59e0b', '#f43f5e', '#ff6b35'],
        github: 'https://github.com/Chaitanya187/FIRE-WATCHER',
        live: 'https://github.com/Chaitanya187/FIRE-WATCHER',
        date: 'November 2025',
    },
    {
        title: 'Alchemy – Generative AI for Novel Drug Discovery',
        description: 'Engineered a Char-RNN (LSTM) generative model to synthesize novel drug-like SMILES strings, trained on a dataset of ~1,200 EGFR-targeting bioactive compounds curated from ChEMBL. Built a cheminformatics pipeline in RDKit to preprocess molecules using Lipinski\'s Rule of 5 and evaluate generated outputs for ~85–90% chemical validity, ~70% uniqueness, and drug-likeness using QED scores.',
        tags: ['Python', 'PyTorch', 'RDKit', 'Pandas', 'Matplotlib', 'Google Colab'],
        gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
        glowColors: ['#7c3aed', '#06b6d4', '#38bdf8'],
        github: 'https://github.com/Chaitanya187/ALCHEMY',
        live: 'https://github.com/Chaitanya187/ALCHEMY',
        date: 'April – May 2025',
    },
];

const techLogos = [
    { node: <SiCplusplus />, title: 'C++' },
    { node: <SiC />, title: 'C' },
    { node: <FaJava />, title: 'Java' },
    { node: <SiPython />, title: 'Python' },
    { node: <SiPostgresql />, title: 'PostgreSQL' },
    { node: <SiFastapi />, title: 'FastAPI' },
    { node: <SiPytorch />, title: 'PyTorch' },
    { node: <SiPandas />, title: 'Pandas' },
    { node: <SiDocker />, title: 'Docker' },
    { node: <SiGit />, title: 'Git' },
    { node: <SiLinux />, title: 'Linux' },
];

function ProjectCard({ project, index, isInView }) {
    const tilt = useTiltCard(10);

    return (
        <motion.div
            ref={tilt.ref}
            style={{ ...tilt.style, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.12 }}
        >
            <BorderGlow
                colors={project.glowColors}
                glowColor="270 80 60"
                backgroundColor="rgba(10, 10, 30, 0.85)"
                borderRadius={20}
                glowRadius={50}
                glowIntensity={1.2}
            >
                <div className="project-card glass-card">
                    <div className="project-card__accent" style={{ background: project.gradient }} />
                    <div className="project-card__shimmer" style={{ background: project.gradient }} />

                    <div className="project-card__header">
                        <motion.div
                            className="project-card__icon"
                            style={{ background: project.gradient }}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6, ease: 'easeInOut' }}
                        >
                            <HiCode />
                        </motion.div>
                        <div className="project-card__links">
                            <motion.a
                                href={project.github}
                                className="project-card__link"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.15, y: -2 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <FaGithub />
                            </motion.a>
                        </div>
                    </div>

                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>

                    <div className="project-card__tags">
                        {project.tags.map((tag, j) => (
                            <motion.span
                                key={j}
                                className="tag"
                                whileHover={{ scale: 1.1, y: -2 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                            >
                                {tag}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </BorderGlow>
        </motion.div>
    );
}

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="projects" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Portfolio</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Featured Projects" />
                    </h2>
                    <p className="section-subtitle">
                        A selection of projects that showcase my skills and creativity
                    </p>
                </motion.div>

                <div className="projects__grid">
                    {projects.map((project, i) => (
                        <ProjectCard key={i} project={project} index={i} isInView={isInView} />
                    ))}
                </div>

                {/* Tech Stack LogoLoop */}
                <motion.div
                    className="projects__marquee-wrap"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <LogoLoop
                        logos={techLogos}
                        speed={80}
                        direction="left"
                        logoHeight={36}
                        gap={50}
                        pauseOnHover
                        scaleOnHover
                        fadeOut
                        fadeOutColor="#050510"
                    />
                </motion.div>
            </div>
        </section>
    );
}
