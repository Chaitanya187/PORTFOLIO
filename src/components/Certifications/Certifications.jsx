import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiX } from 'react-icons/hi';
import { LetterPullUp } from '../Animations/AnimationHooks';
import BounceCards from '../BounceCards/BounceCards';
import certInfosys from '../../assets/certs/cert-infosys.png';
import certNptel from '../../assets/certs/cert-nptel.png';
import certCoursera from '../../assets/certs/cert-coursera.png';
import './Certifications.css';

const certImages = [certInfosys, certCoursera, certNptel];

const certLabels = [
    { title: 'Computational Theory', issuer: 'Infosys Springboard', date: 'August 2025' },
    { title: 'Fundamentals of Network Communication', issuer: 'Coursera', date: 'September 2025' },
    { title: 'Privacy & Security in Online Social Media', issuer: 'Nptel', date: 'October 2025' },
];

const transformStyles = [
    'rotate(-5deg) translate(-200px, -10px)',
    'rotate(0deg) translate(0px, 0px)',
    'rotate(5deg) translate(200px, -10px)',
];

function Lightbox({ image, label, onClose }) {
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
                <img src={image} alt={label?.title || 'Certificate'} className="lightbox__image" />
                {label && (
                    <div className="lightbox__caption">
                        <h4>{label.title}</h4>
                        <p>{label.issuer} · {label.date}</p>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}

export default function Certifications() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [lightboxIndex, setLightboxIndex] = useState(null);

    return (
        <section id="certifications" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Certificates</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Certifications" />
                    </h2>
                    <p className="section-subtitle">
                        Industry-recognized certifications validating my expertise
                    </p>
                </motion.div>

                <motion.div
                    className="certs__bounce-wrapper"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <BounceCards
                        className="certs__bounce"
                        images={certImages}
                        containerWidth={700}
                        containerHeight={300}
                        animationDelay={0.5}
                        animationStagger={0.08}
                        easeType="elastic.out(1, 0.8)"
                        transformStyles={transformStyles}
                        enableHover={true}
                        onCardClick={(idx) => setLightboxIndex(idx)}
                    />
                </motion.div>

                <div className="certs__labels">
                    {certLabels.map((cert, i) => (
                        <motion.div
                            key={i}
                            className="certs__label"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                            onClick={() => setLightboxIndex(i)}
                            style={{ cursor: 'pointer' }}
                        >
                            <h4 className="certs__label-title">{cert.title}</h4>
                            <p className="certs__label-issuer">{cert.issuer}</p>
                            <span className="certs__label-date">{cert.date}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {lightboxIndex !== null && (
                    <Lightbox
                        image={certImages[lightboxIndex]}
                        label={certLabels[lightboxIndex]}
                        onClose={() => setLightboxIndex(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
