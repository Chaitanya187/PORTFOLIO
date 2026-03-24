import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiAcademicCap, HiCalendar, HiLocationMarker } from 'react-icons/hi';
import { SpotlightCard, LetterPullUp } from '../Animations/AnimationHooks';
import './Education.css';

const education = [
    {
        degree: 'Bachelor of Technology (B.Tech)',
        field: 'Computer Science and Engineering',
        institution: 'Lovely Professional University',
        location: 'Punjab, India',
        period: 'Since August 2023',
        gpaDisplay: 'CGPA: 6.9',
        current: true,
    },
    {
        degree: 'Intermediate',
        field: 'Science',
        institution: 'Resonance College',
        location: 'Hyderabad, Telangana',
        period: 'April 2021 – March 2023',
        gpaDisplay: '85%',
        current: false,
    },
    {
        degree: 'Matriculation',
        field: 'General',
        institution: 'Unicent School',
        location: 'Hyderabad, Telangana',
        period: 'April 2020 – March 2021',
        gpaDisplay: '85%',
        current: false,
    },
];

export default function Education() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="education" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Academic</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Education" />
                    </h2>
                    <p className="section-subtitle">
                        My academic journey and educational background
                    </p>
                </motion.div>

                <div className="education__list">
                    {education.map((edu, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                        >
                            <SpotlightCard
                                className={`education-card glass-card ${edu.current ? 'education-card--current' : ''}`}
                            >
                                <div className="education-card__header">
                                    <motion.div
                                        className="education-card__icon"
                                        whileHover={{ rotate: 15, scale: 1.1 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <HiAcademicCap />
                                    </motion.div>
                                    <div className="education-card__info">
                                        <h3 className="education-card__degree">{edu.degree}</h3>
                                        <p className="education-card__field">{edu.field}</p>
                                    </div>
                                    <div className="education-card__badges">
                                        {edu.current && <div className="education-card__current-badge">Current</div>}
                                        <div className="education-card__gpa">{edu.gpaDisplay}</div>
                                    </div>
                                </div>

                                <div className="education-card__meta">
                                    <span><HiLocationMarker /> {edu.institution}, {edu.location}</span>
                                    <span><HiCalendar /> {edu.period}</span>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
