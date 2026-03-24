import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SpotlightCard, GradientText, LetterPullUp, CountUp } from '../Animations/AnimationHooks';
import './Achievements.css';

const achievements = [
    {
        title: 'Top 20 – DSCI-EY National Level Hackathon',
        description: 'Developed an AI-powered forensic framework (CLIF) that leverages eBPF and cryptographic chains to automate threat hunting and ensure legal admissibility of logs.',
        icon: '🏆',
        stat: { value: 20, suffix: '', label: 'Top Position' },
        date: 'November 2025',
    },
    {
        title: '8th Position – Coding & Problem-Solving Challenge',
        description: 'Secured 8th position among 200+ participants in a Coding and Problem-Solving Challenge, utilizing solutions under time constraint.',
        icon: '💻',
        stat: { value: 200, suffix: '+', label: 'Participants' },
        date: 'December 2024',
    },
];

export default function Achievements() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="achievements" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Achievements</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Achievements" />
                    </h2>
                    <p className="section-subtitle">
                        Milestones and recognitions that I'm proud of
                    </p>
                </motion.div>

                <div className="achievements__grid">
                    {achievements.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="achievements__card-wrap"
                        >
                            <SpotlightCard className="achievement-card glass-card">
                                <div className="achievement-card__emoji">{item.icon}</div>
                                <h3 className="achievement-card__title">
                                    <GradientText colors={['#7c3aed', '#06b6d4', '#7c3aed']}>{item.title}</GradientText>
                                </h3>
                                <p className="achievement-card__desc">{item.description}</p>
                                <div className="achievement-card__stat">
                                    <span className="achievement-card__stat-value">
                                        <CountUp end={item.stat.value} suffix={item.stat.suffix} duration={1500} />
                                    </span>
                                    <span className="achievement-card__stat-label">{item.stat.label}</span>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
