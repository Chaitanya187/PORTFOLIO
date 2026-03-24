import { useCallback, useEffect, useMemo, useRef, useState, memo } from 'react';
import './LogoLoop.css';

const ANIMATION_CONFIG = { SMOOTH_TAU: 0.25, MIN_COPIES: 2, COPY_HEADROOM: 2 };

const useAnimationLoop = (trackRef, targetVelocity, seqWidth, isHovered, hoverSpeed) => {
    const rafRef = useRef(null);
    const lastTimestampRef = useRef(null);
    const offsetRef = useRef(0);
    const velocityRef = useRef(0);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        if (seqWidth > 0) {
            offsetRef.current = ((offsetRef.current % seqWidth) + seqWidth) % seqWidth;
            track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
        const animate = timestamp => {
            if (lastTimestampRef.current === null) lastTimestampRef.current = timestamp;
            const deltaTime = Math.max(0, timestamp - lastTimestampRef.current) / 1000;
            lastTimestampRef.current = timestamp;
            const target = isHovered && hoverSpeed !== undefined ? hoverSpeed : targetVelocity;
            const easingFactor = 1 - Math.exp(-deltaTime / ANIMATION_CONFIG.SMOOTH_TAU);
            velocityRef.current += (target - velocityRef.current) * easingFactor;
            if (seqWidth > 0) {
                let nextOffset = offsetRef.current + velocityRef.current * deltaTime;
                nextOffset = ((nextOffset % seqWidth) + seqWidth) % seqWidth;
                offsetRef.current = nextOffset;
                track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
            }
            rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);
        return () => {
            if (rafRef.current !== null) {
                cancelAnimationFrame(rafRef.current);
                rafRef.current = null;
            }
            lastTimestampRef.current = null;
        };
    }, [targetVelocity, seqWidth, isHovered, hoverSpeed, trackRef]);
};

export const LogoLoop = memo(({
    logos,
    speed = 120,
    direction = 'left',
    logoHeight = 28,
    gap = 32,
    pauseOnHover,
    hoverSpeed,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    renderItem,
    className,
    style
}) => {
    const containerRef = useRef(null);
    const trackRef = useRef(null);
    const seqRef = useRef(null);
    const [seqWidth, setSeqWidth] = useState(0);
    const [copyCount, setCopyCount] = useState(ANIMATION_CONFIG.MIN_COPIES);
    const [isHovered, setIsHovered] = useState(false);

    const effectiveHoverSpeed = useMemo(() => {
        if (hoverSpeed !== undefined) return hoverSpeed;
        if (pauseOnHover === true) return 0;
        return undefined;
    }, [hoverSpeed, pauseOnHover]);

    const targetVelocity = useMemo(() => {
        const magnitude = Math.abs(speed);
        const dirMul = direction === 'left' ? 1 : -1;
        const speedMul = speed < 0 ? -1 : 1;
        return magnitude * dirMul * speedMul;
    }, [speed, direction]);

    const updateDimensions = useCallback(() => {
        const containerWidth = containerRef.current?.clientWidth ?? 0;
        const sequenceRect = seqRef.current?.getBoundingClientRect?.();
        const sequenceWidth = sequenceRect?.width ?? 0;
        if (sequenceWidth > 0) {
            setSeqWidth(Math.ceil(sequenceWidth));
            const copiesNeeded = Math.ceil(containerWidth / sequenceWidth) + ANIMATION_CONFIG.COPY_HEADROOM;
            setCopyCount(Math.max(ANIMATION_CONFIG.MIN_COPIES, copiesNeeded));
        }
    }, []);

    useEffect(() => {
        if (!window.ResizeObserver) { updateDimensions(); return; }
        const observers = [containerRef, seqRef].map(ref => {
            if (!ref.current) return null;
            const observer = new ResizeObserver(updateDimensions);
            observer.observe(ref.current);
            return observer;
        });
        updateDimensions();
        return () => observers.forEach(o => o?.disconnect());
    }, [updateDimensions]);

    useAnimationLoop(trackRef, targetVelocity, seqWidth, isHovered, effectiveHoverSpeed);

    const cssVariables = useMemo(() => ({
        '--logoloop-gap': `${gap}px`,
        '--logoloop-logoHeight': `${logoHeight}px`,
        ...(fadeOutColor && { '--logoloop-fadeColor': fadeOutColor })
    }), [gap, logoHeight, fadeOutColor]);

    const rootClassName = useMemo(() =>
        ['logoloop', 'logoloop--horizontal', fadeOut && 'logoloop--fade', scaleOnHover && 'logoloop--scale-hover', className]
            .filter(Boolean).join(' '),
        [fadeOut, scaleOnHover, className]
    );

    const handleMouseEnter = useCallback(() => {
        if (effectiveHoverSpeed !== undefined) setIsHovered(true);
    }, [effectiveHoverSpeed]);
    const handleMouseLeave = useCallback(() => {
        if (effectiveHoverSpeed !== undefined) setIsHovered(false);
    }, [effectiveHoverSpeed]);

    const renderLogoItem = useCallback((item, key) => {
        if (renderItem) return <li className="logoloop__item" key={key}>{renderItem(item, key)}</li>;
        const isNodeItem = 'node' in item;
        const content = isNodeItem
            ? <span className="logoloop__node">{item.node}</span>
            : <img src={item.src} alt={item.alt ?? ''} loading="lazy" draggable={false} />;
        const itemContent = item.href
            ? <a className="logoloop__link" href={item.href} target="_blank" rel="noreferrer noopener">{content}</a>
            : content;
        return <li className="logoloop__item" key={key}>{itemContent}</li>;
    }, [renderItem]);

    const logoLists = useMemo(() =>
        Array.from({ length: copyCount }, (_, copyIndex) => (
            <ul className="logoloop__list" key={`copy-${copyIndex}`} aria-hidden={copyIndex > 0} ref={copyIndex === 0 ? seqRef : undefined}>
                {logos.map((item, itemIndex) => renderLogoItem(item, `${copyIndex}-${itemIndex}`))}
            </ul>
        )),
        [copyCount, logos, renderLogoItem]
    );

    return (
        <div ref={containerRef} className={rootClassName} style={{ width: '100%', ...cssVariables, ...style }}>
            <div className="logoloop__track" ref={trackRef} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                {logoLists}
            </div>
        </div>
    );
});

LogoLoop.displayName = 'LogoLoop';
export default LogoLoop;
