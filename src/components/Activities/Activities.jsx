import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SpotlightCard, useMagneticHover, LetterPullUp } from '../Animations/AnimationHooks';
import './Activities.css';

const activities = [
    {
        title: 'Technical Club Lead',
        role: 'President',
        period: '2024 - Present',
        description: 'Leading the university technical club, organizing coding workshops, hackathons, and tech talks with industry professionals.',
        icon: '🎯',
        tags: ['Leadership', 'Event Management', 'Mentoring'],
    },
    {
        title: 'Volunteer Teaching',
        role: 'Instructor',
        period: '2023 - Present',
        description: 'Teaching programming fundamentals to underprivileged students through NGO partnerships, impacting 100+ students.',
        icon: '📚',
        tags: ['Teaching', 'Community Service', 'Education'],
    },
    {
        title: 'Sports & Fitness',
        role: 'Team Captain',
        period: '2023 - Present',
        description: 'Captaining the university cricket/basketball team and participating in inter-college tournaments.',
        icon: '⚽',
        tags: ['Sports', 'Teamwork', 'Discipline'],
    },
    {
        title: 'Content Creation',
        role: 'Tech Blogger',
        period: '2024 - Present',
        description: 'Writing technical blogs and creating video tutorials on web development, reaching 5000+ monthly readers.',
        icon: '✍️',
        tags: ['Writing', 'Video', 'Knowledge Sharing'],
    },
];

function ActivityCard({ item, index, isInView }) {
    const magnetic = useMagneticHover(0.15);

    return (
        <motion.div
            ref={magnetic.ref}
            style={magnetic.style}
            initial={{ opacity: 0, y: 30, rotateX: 5 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.12 }}
        >
            <SpotlightCard
                className="activity-card glass-card"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300 }}
            >
                <div className="activity-card__top">
                    <div className="activity-card__emoji">{item.icon}</div>
                    <div className="activity-card__badge">{item.role}</div>
                </div>
                <h3 className="activity-card__title">{item.title}</h3>
                <span className="activity-card__period">{item.period}</span>
                <p className="activity-card__desc">{item.description}</p>
                <div className="activity-card__tags">
                    {item.tags.map((tag, j) => (
                        <motion.span
                            key={j}
                            className="tag"
                            whileHover={{ scale: 1.08, y: -2 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                        >
                            {tag}
                        </motion.span>
                    ))}
                </div>
            </SpotlightCard>
        </motion.div>
    );
}

export default function Activities() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="activities" className="section">
            <div className="section-container" ref={ref}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Beyond Code</span>
                    <h2 className="section-title">
                        <LetterPullUp text="Extra Curricular Activities" />
                    </h2>
                    <p className="section-subtitle">
                        Life beyond the screen — leadership, community, and personal growth
                    </p>
                </motion.div>

                <div className="activities__grid">
                    {activities.map((item, i) => (
                        <ActivityCard key={i} item={item} index={i} isInView={isInView} />
                    ))}
                </div>
            </div>
        </section>
    );
}
