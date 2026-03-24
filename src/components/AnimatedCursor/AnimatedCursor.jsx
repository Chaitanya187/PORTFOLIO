import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './AnimatedCursor.css';

export default function AnimatedCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const smoothX = useSpring(cursorX, { damping: 25, stiffness: 300, mass: 0.5 });
    const smoothY = useSpring(cursorY, { damping: 25, stiffness: 300, mass: 0.5 });

    const trailX = useSpring(cursorX, { damping: 40, stiffness: 150, mass: 1 });
    const trailY = useSpring(cursorY, { damping: 40, stiffness: 150, mass: 1 });

    const handleMouseMove = useCallback((e) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        setIsVisible(true);
    }, [cursorX, cursorY]);

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);
        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        // Detect hoverable elements
        const addHoverListeners = () => {
            const hoverables = document.querySelectorAll('a, button, .glass-card, .btn-primary, .btn-outline, .project-card, .cert-card, .navbar__link');
            hoverables.forEach(el => {
                el.addEventListener('mouseenter', () => setIsHovering(true));
                el.addEventListener('mouseleave', () => setIsHovering(false));
            });
        };

        // Run after DOM is ready and on mutations
        addHoverListeners();
        const observer = new MutationObserver(addHoverListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
            observer.disconnect();
        };
    }, [handleMouseMove]);

    // Don't show on touch devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <div className={`animated-cursor-container ${isVisible ? 'visible' : ''}`}>
            {/* Main cursor dot */}
            <motion.div
                className={`cursor-dot ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />

            {/* Glow ring */}
            <motion.div
                className={`cursor-ring ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
                style={{
                    x: trailX,
                    y: trailY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />

            {/* Glow trail */}
            <motion.div
                className="cursor-glow"
                style={{
                    x: trailX,
                    y: trailY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />
        </div>
    );
}
