import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import GlowingEffect from './GlowingEffect';

const InteractionCard = ({ onClick, title, type, id, thumbnail, children }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, {
        stiffness: 150,
        damping: 15
    });
    const mouseYSpring = useSpring(y, {
        stiffness: 150,
        damping: 15
    });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => onClick(id)}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            layoutId={`card-${id}`}
            className="relative aspect-[4/3] rounded-3xl cursor-pointer group"
        >
            {/* Glowing Effect - Positioned behind the card */}
            <GlowingEffect
                spread={50}
                glow={true}
                disabled={false}
                proximity={80}
            />

            {/* Card Content Container - Covers the glow except at edges */}
            <div className="absolute inset-0 rounded-3xl bg-void-surface border border-white/10 overflow-hidden">

                {/* Content Placeholder (Image/Video) or Thumbnail */}
                <div className="absolute inset-0 bg-[#0A0A0A] flex items-center justify-center transform-gpu overflow-hidden">
                    {thumbnail ? (
                        <>
                            <img
                                src={thumbnail}
                                alt={title}
                                className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-all duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 pointer-events-none" />
                        </>
                    ) : (
                        <>
                            {/* Simple placeholder shape */}
                            <div className="w-16 h-16 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-500 blur-xl" />
                            <div className="w-12 h-12 rounded-full bg-white/10 absolute" />
                        </>
                    )}
                </div>

                {/* Custom Overlay Content (e.g. Widget Preview) */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none scale-150">
                    {children}
                </div>

                {/* Gradient Overlay for shine */}
                <motion.div
                    style={{ opacity: useTransform(mouseXSpring, [-0.5, 0.5], [0, 0.4]) }}
                    className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none mix-blend-overlay"
                />

                {/* Metadata */}
                <div className="absolute bottom-0 left-0 p-4 sm:p-6 translate-y-2 sm:translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out w-full z-10">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-white font-bold text-base sm:text-lg tracking-tight drop-shadow-lg line-clamp-1">{title}</span>
                        <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-white/10 text-[8px] sm:text-[10px] text-white/80 uppercase tracking-wider border border-white/5 backdrop-blur-md shrink-0">{type}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default InteractionCard;


