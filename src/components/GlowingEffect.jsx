import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const GlowingEffect = ({
    spread = 40,
    glow = true,
    disabled = false,
    proximity = 64,
    borderWidth = 2,
}) => {
    const containerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 400, damping: 30 };
    const glowX = useSpring(mouseX, springConfig);
    const glowY = useSpring(mouseY, springConfig);

    useEffect(() => {
        if (disabled) return;

        const container = containerRef.current?.parentElement?.parentElement;
        if (!container) return;

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const isWithinBounds =
                x >= -proximity &&
                x <= rect.width + proximity &&
                y >= -proximity &&
                y <= rect.height + proximity;

            if (isWithinBounds) {
                setIsVisible(true);
                mouseX.set(x);
                mouseY.set(y);
            } else {
                setIsVisible(false);
            }
        };

        const handleMouseEnter = () => setIsHovered(true);
        const handleMouseLeave = () => {
            setIsHovered(false);
            setIsVisible(false);
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseenter', handleMouseEnter);
        container.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseenter', handleMouseEnter);
            container.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [disabled, proximity, mouseX, mouseY]);

    if (disabled) return null;

    return (
        <div
            ref={containerRef}
            className="pointer-events-none absolute -inset-[1px] rounded-[inherit] overflow-hidden"
            style={{ zIndex: -1 }}
        >
            {/* Multi-color Border Glow that follows cursor */}
            {glow && isVisible && (
                <motion.div
                    className="absolute pointer-events-none"
                    style={{
                        x: glowX,
                        y: glowY,
                        width: spread * 4,
                        height: spread * 4,
                        marginLeft: -spread * 2,
                        marginTop: -spread * 2,
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                        opacity: isHovered ? 1 : 0.7,
                        scale: isHovered ? 1.2 : 1
                    }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Conic gradient glow */}
                    <div
                        className="absolute inset-0 rounded-full"
                        style={{
                            background: `conic-gradient(
                                from 0deg,
                                rgba(168, 85, 247, 1),
                                rgba(59, 130, 246, 1),
                                rgba(34, 211, 238, 1),
                                rgba(236, 72, 153, 1),
                                rgba(168, 85, 247, 1)
                            )`,
                            filter: `blur(${spread * 0.6}px)`,
                        }}
                    />
                    {/* Bright core */}
                    <div
                        className="absolute inset-[20%] rounded-full"
                        style={{
                            background: `radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)`,
                            filter: `blur(${spread * 0.2}px)`,
                        }}
                    />
                </motion.div>
            )}
        </div>
    );
};

export default GlowingEffect;
