import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiDownload } from 'react-icons/hi';
import { LetterPullUp } from '../Animations/AnimationHooks';
import './Resume.css';

const RESUME_URL = '/resume/resume.pdf';

export default function Resume() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="resume" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">CV</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Resume" />
                    </h2>
                    <p className="section-subtitle">
                        My professional resume and curriculum vitae
                    </p>
                </motion.div>

                <motion.div
                    className="resume__wrapper"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="resume__actions">
                        <motion.a
                            href={RESUME_URL}
                            download="Perumalla_Chaitanya_Sai_Charan_Resume.pdf"
                            className="resume__btn resume__btn--download"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <HiDownload /> Download CV
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
