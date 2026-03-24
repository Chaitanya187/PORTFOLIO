import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiAcademicCap, HiCalendar, HiPhotograph, HiX } from 'react-icons/hi';
import { SpotlightCard, LetterPullUp } from '../Animations/AnimationHooks';
import certMerit from '../../assets/certs/cert-merit.png';
import './Training.css';

const trainings = [
    {
        title: 'Mastering Data Structures & Algorithms',
        provider: 'Centre of Professional Enhancement',
        duration: 'July 2025',
        description: 'Completed Data Structures & Algorithms training, covering core concepts and analytical and algorithmic reasoning techniques. Practiced implementation of key structures such as arrays, linked lists, stacks, queues, trees, and graphs on various platforms like LeetCode, GeekforGeeks and Code360.',
        skills: ['Arrays', 'Trees', 'Graphs', 'Recursion', 'Sorting', 'Searching'],
        icon: '🧠',
        certificate: certMerit,
    },
];

function CertLightbox({ image, onClose }) {
    return (
        <motion.div
            className="lightbox__overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
        >
            <motion.div
                className="lightbox__content"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={e => e.stopPropagation()}
            >
                <button className="lightbox__close" onClick={onClose}>
                    <HiX />
                </button>
                <img src={image} alt="Certificate of Merit" className="lightbox__image" />
                <div className="lightbox__caption">
                    <h4>Certificate of Merit</h4>
                    <p>Centre for Professional Enhancement · LPU</p>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Training() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const timelineRef = useRef(null);
    const [showCert, setShowCert] = useState(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start 80%', 'end 20%'],
    });
    const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section id="training" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Learning</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Training & Courses" />
                    </h2>
                    <p className="section-subtitle">
                        Professional development programs and specialized courses I've completed
                    </p>
                </motion.div>

                <div className="training__timeline" ref={timelineRef}>
                    {/* Animated timeline line */}
                    <div className="training__timeline-track">
                        <motion.div className="training__timeline-fill" style={{ height: lineHeight }} />
                    </div>

                    {trainings.map((training, i) => (
                        <motion.div
                            key={i}
                            className="training__item"
                            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                        >
                            <motion.div
                                className="training__dot"
                                initial={{ scale: 0 }}
                                animate={isInView ? { scale: 1 } : {}}
                                transition={{ duration: 0.3, delay: i * 0.15 + 0.2, type: 'spring' }}
                            />
                            <SpotlightCard
                                className="training__card glass-card"
                                whileHover={{ scale: 1.02, y: -4 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <div className="training__card-emoji">{training.icon}</div>
                                <div className="training__card-content">
                                    <h3 className="training__card-title">{training.title}</h3>
                                    <div className="training__card-meta">
                                        <span><HiAcademicCap /> {training.provider}</span>
                                        <span><HiCalendar /> {training.duration}</span>
                                    </div>
                                    <p className="training__card-desc">{training.description}</p>
                                    <div className="training__card-skills">
                                        {training.skills.map((skill, j) => (
                                            <motion.span
                                                key={j}
                                                className="tag"
                                                whileHover={{ scale: 1.08 }}
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                    {training.certificate && (
                                        <motion.button
                                            className="training__view-cert"
                                            onClick={() => setShowCert(training.certificate)}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <HiPhotograph /> View Certificate
                                        </motion.button>
                                    )}
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {showCert && (
                    <CertLightbox image={showCert} onClose={() => setShowCert(null)} />
                )}
            </AnimatePresence>
        </section>
    );
}
