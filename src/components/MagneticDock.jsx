import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Search, Bell, Settings, User, Music, Camera, Mail, Heart } from 'lucide-react';

const DOCK_ITEMS = [
    { icon: Home, label: 'Home' },
    { icon: Search, label: 'Search' },
    { icon: Bell, label: 'Alerts' },
    { icon: Music, label: 'Music' },
    { icon: Camera, label: 'Camera' },
    { icon: Mail, label: 'Mail' },
    { icon: Heart, label: 'Favorites' },
    { icon: Settings, label: 'Settings' },
];

export default function MagneticDock() {
    const [mouseX, setMouseX] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const handleMouseMove = (e, containerRect) => {
        setMouseX(e.clientX - containerRect.left);
    };

    const handleMouseLeave = () => {
        setMouseX(null);
        setHoveredIndex(null);
    };

    const getScale = (index, totalItems) => {
        if (mouseX === null) return 1;

        const itemWidth = 64;
        const gap = 8;
        const itemCenter = index * (itemWidth + gap) + itemWidth / 2;
        const distance = Math.abs(mouseX - itemCenter);
        const maxDistance = 120;

        if (distance > maxDistance) return 1;

        // Quadratic falloff for smooth scaling
        const scale = 1 + 0.5 * Math.pow(1 - distance / maxDistance, 2);
        return Math.min(scale, 1.5);
    };

    return (
        <div className="relative w-full h-full bg-black flex flex-col items-center justify-end pb-16 font-sans text-white overflow-hidden">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black to-black pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.02] blur-[100px] rounded-full" />

            {/* Demo Content Area */}
            <div className="flex-1 flex items-center justify-center">
                <p className="text-white/20 text-sm font-mono uppercase tracking-widest">Hover the dock below</p>
            </div>

            {/* The Dock */}
            <motion.div
                className="relative flex items-end gap-2 p-3 rounded-2xl glass-panel"
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget.getBoundingClientRect())}
                onMouseLeave={handleMouseLeave}
            >
                {DOCK_ITEMS.map((item, index) => {
                    const Icon = item.icon;
                    const scale = getScale(index, DOCK_ITEMS.length);
                    const isHovered = hoveredIndex === index;

                    return (
                        <motion.div
                            key={item.label}
                            className="relative flex flex-col items-center"
                            onMouseEnter={() => setHoveredIndex(index)}
                            style={{ originY: 1 }}
                            animate={{ scale }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        >
                            {/* Tooltip */}
                            {isHovered && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute -top-10 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-xs font-medium whitespace-nowrap border border-white/10"
                                >
                                    {item.label}
                                </motion.div>
                            )}

                            {/* Icon Button */}
                            <div className={`
                w-14 h-14 rounded-xl flex items-center justify-center cursor-pointer transition-colors duration-200
                ${isHovered ? 'bg-white/20' : 'bg-white/5'}
              `}>
                                <Icon size={24} className={isHovered ? 'text-white' : 'text-white/60'} />
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
}
