import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiUserGroup, HiLightningBolt, HiGlobe } from 'react-icons/hi';
import { LetterPullUp, GlowingBorder, CountUp, SpotlightCard } from '../Animations/AnimationHooks';
import profileImg from '../../assets/profile.jpeg';
import './About.css';

const highlights = [
    { icon: <HiUserGroup />, label: 'Team Player', desc: 'Collaborating effectively across teams' },
    { icon: <HiGlobe />, label: 'Leadership', desc: 'Guiding teams toward shared goals' },
    { icon: <HiLightningBolt />, label: 'Adaptability', desc: 'Quickly adapting to new challenges' },
];

const stats = [
    { value: 2, suffix: '+', label: 'Projects Built' },
    { value: 3, suffix: '', label: 'Certifications' },
    { value: 4, suffix: '', label: 'Languages' },
    { value: 2, suffix: '+', label: 'Years Learning' },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="about" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Introduction</span>
                    <h2 className="section-title">
                        <LetterPullUp text="About Me" />
                    </h2>
                    <p className="section-subtitle">
                        A brief summary of who I am and what drives my passion for technology
                    </p>
                </motion.div>

                {/* Stats Bar */}
                <motion.div
                    className="about__stats"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    {stats.map((stat, i) => (
                        <div key={i} className="about__stat">
                            <span className="about__stat-value">
                                <CountUp end={stat.value} suffix={stat.suffix} duration={2000} />
                            </span>
                            <span className="about__stat-label">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                <div className="about__grid">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <SpotlightCard className="about__text glass-card">
                            <p>
                                I'm Perumalla Chaitanya Sai Charan, a Computer Science & Engineering student at
                                Lovely Professional University, Punjab. Proficient in C++, C, Java, and Python, I
                                focus on building high-performance, data-intensive applications and AI-driven solutions.
                            </p>
                            <p>
                                From real-time geospatial monitoring systems (FireWatcher) to generative AI for drug
                                discovery (Alchemy), I approach every project with curiosity and a drive for impact.
                                I work confidently with tools like Git, Docker, Linux, and PostgreSQL.
                            </p>
                            <p>
                                Beyond coding, I've competed in national hackathons (DSCI-EY Top 20), earned
                                certifications from Nptel, Infosys, and Coursera, and continuously sharpen my DSA skills.
                            </p>
                        </SpotlightCard>
                    </motion.div>

                    <motion.div
                        className="about__highlights"
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {highlights.map((item, i) => (
                            <GlowingBorder key={i}>
                                <motion.div
                                    className="about__highlight glass-card"
                                    whileHover={{ scale: 1.03, x: 4 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <div className="about__highlight-icon">{item.icon}</div>
                                    <div>
                                        <h4 className="about__highlight-label">{item.label}</h4>
                                        <p className="about__highlight-desc">{item.desc}</p>
                                    </div>
                                </motion.div>
                            </GlowingBorder>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
