import { useRef, useEffect, useState, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useInView, useAnimationControls } from 'framer-motion';

/**
 * useTiltCard - ReactBits-inspired 3D tilt on hover
 */
export function useTiltCard(intensity = 15) {
    const ref = useRef(null);
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);
    const smoothRotateX = useSpring(rotateX, { damping: 20, stiffness: 200 });
    const smoothRotateY = useSpring(rotateY, { damping: 20, stiffness: 200 });

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const handleMove = (e) => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const x = (e.clientX - centerX) / (rect.width / 2);
            const y = (e.clientY - centerY) / (rect.height / 2);
            rotateX.set(-y * intensity);
            rotateY.set(x * intensity);
        };

        const handleLeave = () => {
            rotateX.set(0);
            rotateY.set(0);
        };

        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);
        return () => {
            el.removeEventListener('mousemove', handleMove);
            el.removeEventListener('mouseleave', handleLeave);
        };
    }, [intensity, rotateX, rotateY]);

    return { ref, style: { rotateX: smoothRotateX, rotateY: smoothRotateY, transformPerspective: 800 } };
}

/**
 * useMagneticHover - Elements that pull toward cursor on hover
 */
export function useMagneticHover(strength = 0.3) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const smoothX = useSpring(x, { damping: 15, stiffness: 200 });
    const smoothY = useSpring(y, { damping: 15, stiffness: 200 });

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const handleMove = (e) => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            x.set((e.clientX - centerX) * strength);
            y.set((e.clientY - centerY) * strength);
        };

        const handleLeave = () => {
            x.set(0);
            y.set(0);
        };

        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);
        return () => {
            el.removeEventListener('mousemove', handleMove);
            el.removeEventListener('mouseleave', handleLeave);
        };
    }, [strength, x, y]);

    return { ref, style: { x: smoothX, y: smoothY } };
}

/**
 * useScrollReveal - Scroll-triggered reveal animations (stagger children)
 */
export function useScrollReveal(threshold = 0.1) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: threshold });
    return { ref, isInView };
}

/**
 * useParallax - Parallax scrolling effect
 */
export function useParallax(offset = 50) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
    const smoothY = useSpring(y, { damping: 30, stiffness: 100 });
    return { ref, y: smoothY };
}

/**
 * useCounter - Animated number counter
 */
export function useCounter(end, duration = 2000) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;
        let startTime;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return { ref, count };
}

/**
 * ScrollRevealWrapper - Component wrapper for scroll-triggered animations
 */
export function ScrollRevealWrapper({ children, delay = 0, direction = 'up', className = '' }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    const directions = {
        up: { y: 40, x: 0 },
        down: { y: -40, x: 0 },
        left: { x: 40, y: 0 },
        right: { x: -40, y: 0 },
        scale: { scale: 0.9, y: 0, x: 0 },
    };

    const dir = directions[direction] || directions.up;

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, ...dir }}
            animate={isInView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            {children}
        </motion.div>
    );
}

/**
 * SpotlightCard - Card with cursor-following spotlight effect
 */
export function SpotlightCard({ children, className = '', ...props }) {
    const ref = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMove = (e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    return (
        <motion.div
            ref={ref}
            className={`spotlight-card ${className}`}
            onMouseMove={handleMove}
            {...props}
        >
            <motion.div
                className="spotlight-card__spotlight"
                style={{
                    background: useTransform(
                        [mouseX, mouseY],
                        ([x, y]) => `radial-gradient(350px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.15), transparent 80%)`
                    ),
                }}
            />
            {children}
        </motion.div>
    );
}

/**
 * GlowingBorder - Animated glowing border that follows cursor
 */
export function GlowingBorder({ children, className = '' }) {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMove = (e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <div
            ref={ref}
            className={`glowing-border ${className}`}
            onMouseMove={handleMove}
            style={{
                '--glow-x': `${position.x}px`,
                '--glow-y': `${position.y}px`,
            }}
        >
            {children}
        </div>
    );
}

/**
 * TextReveal - Character-by-character text reveal animation
 */
export function TextReveal({ text, className = '', delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <span ref={ref} className={`text-reveal ${className}`}>
            {text.split('').map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: delay + i * 0.03 }}
                    style={{ display: 'inline-block' }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </span>
    );
}

// ============================================================
// NEW REACTBITS-INSPIRED COMPONENTS
// ============================================================

/**
 * SplitText - ReactBits-style word/character splitting with spring animations
 */
export function SplitText({ text, className = '', delay = 0, splitBy = 'char', animateBy = 'char' }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const words = text.split(' ');

    return (
        <span ref={ref} className={`split-text ${className}`}>
            {words.map((word, wi) => (
                <span key={wi} className="split-text__word">
                    {animateBy === 'word' ? (
                        <motion.span
                            className="split-text__char"
                            initial={{ opacity: 0, y: 40, rotateX: -90 }}
                            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                            transition={{
                                duration: 0.6,
                                delay: delay + wi * 0.08,
                                type: 'spring',
                                damping: 12,
                                stiffness: 100,
                            }}
                        >
                            {word}
                        </motion.span>
                    ) : (
                        word.split('').map((char, ci) => (
                            <motion.span
                                key={ci}
                                className="split-text__char"
                                initial={{ opacity: 0, y: 40, rotateX: -90 }}
                                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                                transition={{
                                    duration: 0.5,
                                    delay: delay + (wi * word.length + ci) * 0.025,
                                    type: 'spring',
                                    damping: 12,
                                    stiffness: 100,
                                }}
                            >
                                {char}
                            </motion.span>
                        ))
                    )}
                    {wi < words.length - 1 && <span className="split-text__space">&nbsp;</span>}
                </span>
            ))}
        </span>
    );
}

/**
 * BlurText - Text that reveals from blur to sharp focus
 */
export function BlurText({ text, className = '', delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const words = text.split(' ');

    return (
        <span ref={ref} className={`blur-text ${className}`}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    className="blur-text__word"
                    initial={{ opacity: 0, filter: 'blur(12px)', y: 8 }}
                    animate={isInView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}}
                    transition={{
                        duration: 0.5,
                        delay: delay + i * 0.06,
                        ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                >
                    {word}{i < words.length - 1 ? '\u00A0' : ''}
                </motion.span>
            ))}
        </span>
    );
}

/**
 * GradientText - Animated gradient text with flowing color
 */
export function GradientText({ children, className = '', colors = ['#7c3aed', '#06b6d4', '#7c3aed'], speed = 3 }) {
    return (
        <span
            className={`gradient-text-animated ${className}`}
            style={{
                backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
                backgroundSize: '200% 100%',
                animation: `gradient-flow ${speed}s ease-in-out infinite`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
            }}
        >
            {children}
        </span>
    );
}

/**
 * ShinyText - Text with a shimmering highlight sweep
 */
export function ShinyText({ children, className = '', speed = 3 }) {
    return (
        <span className={`shiny-text ${className}`} style={{ '--shiny-speed': `${speed}s` }}>
            {children}
        </span>
    );
}

/**
 * StarBorder - Card with animated rotating star/gradient border
 */
export function StarBorder({ children, className = '', color = 'rgba(124, 58, 237, 0.6)', speed = 6 }) {
    return (
        <div className={`star-border ${className}`} style={{ '--star-color': color, '--star-speed': `${speed}s` }}>
            <div className="star-border__glow" />
            <div className="star-border__content">
                {children}
            </div>
        </div>
    );
}

/**
 * Marquee - Infinite scrolling content band
 */
export function Marquee({ children, speed = 30, direction = 'left', pauseOnHover = true, className = '' }) {
    return (
        <div
            className={`marquee ${pauseOnHover ? 'marquee--pause-hover' : ''} ${className}`}
            style={{ '--marquee-speed': `${speed}s`, '--marquee-direction': direction === 'left' ? 'normal' : 'reverse' }}
        >
            <div className="marquee__track">
                <div className="marquee__content">{children}</div>
                <div className="marquee__content" aria-hidden="true">{children}</div>
            </div>
        </div>
    );
}

/**
 * LetterPullUp - Letters pull up one by one from below
 */
export function LetterPullUp({ text, className = '', delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const words = text.split(' ');

    return (
        <span ref={ref} className={`letter-pullup ${className}`}>
            {words.map((word, wi) => (
                <span key={wi} className="letter-pullup__word">
                    {word.split('').map((char, ci) => (
                        <motion.span
                            key={ci}
                            className="letter-pullup__char"
                            initial={{ y: 30, opacity: 0 }}
                            animate={isInView ? { y: 0, opacity: 1 } : {}}
                            transition={{
                                duration: 0.35,
                                delay: delay + (wi * 5 + ci) * 0.04,
                                ease: [0.4, 0, 0, 1],
                            }}
                        >
                            {char}
                        </motion.span>
                    ))}
                    {wi < words.length - 1 && <span>&nbsp;</span>}
                </span>
            ))}
        </span>
    );
}

/**
 * Aurora - Animated aurora/northern lights background
 */
export function Aurora({ className = '', colors = ['#7c3aed', '#06b6d4', '#f43f5e', '#10b981'] }) {
    return (
        <div className={`aurora ${className}`}>
            {colors.map((color, i) => (
                <div
                    key={i}
                    className={`aurora__blob aurora__blob--${i + 1}`}
                    style={{ '--aurora-color': color }}
                />
            ))}
            <div className="aurora__noise" />
        </div>
    );
}

/**
 * AnimatedGridLines - Subtle animated background grid
 */
export function AnimatedGridLines({ className = '' }) {
    return (
        <div className={`animated-grid ${className}`}>
            <div className="animated-grid__lines" />
            <div className="animated-grid__glow" />
        </div>
    );
}

/**
 * FloatingDock - macOS-style floating navigation dock
 */
export function FloatingDock({ items, className = '' }) {
    return (
        <motion.div
            className={`floating-dock ${className}`}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, type: 'spring', damping: 20 }}
        >
            {items.map((item, i) => (
                <motion.a
                    key={i}
                    href={item.href}
                    className="floating-dock__item"
                    title={item.label}
                    whileHover={{ scale: 1.4, y: -8 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                    {item.icon}
                </motion.a>
            ))}
        </motion.div>
    );
}

/**
 * CountUp - Animated count-up number display
 */
export function CountUp({ end, suffix = '', prefix = '', duration = 2000, className = '' }) {
    const { ref, count } = useCounter(end, duration);

    return (
        <span ref={ref} className={`count-up ${className}`}>
            {prefix}{count}{suffix}
        </span>
    );
}

/**
 * Noise - Subtle noise texture overlay
 */
export function Noise({ opacity = 0.03 }) {
    return <div className="noise-overlay" style={{ opacity }} />;
}
