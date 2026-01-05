import React from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'CHAT', label: 'Chat' },
    { id: 'AGENT', label: 'Agent' },
    { id: 'INTERACTION', label: 'Interaction' },
];

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="sticky top-0 z-40 flex justify-center px-3 sm:px-4 py-4 sm:py-6 backdrop-blur-md bg-void/50"
        >
            {/* The Dock - Frosted glass navigation with subtle glow */}
            <div className="relative flex items-center justify-center flex-wrap gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-xl shadow-2xl shadow-black/20">

                {/* Subtle inner glow on the dock */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none" />

                {CATEGORIES.map((category) => {
                    const isActive = activeCategory === category.id;

                    return (
                        <button
                            key={category.id}
                            onClick={() => onCategoryChange(category.id)}
                            className={`
                                relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 z-10
                                ${isActive ? 'text-black' : 'text-white/60 hover:text-white'}
                            `}
                        >
                            {/* Active Background - The White Pill with layoutId for smooth animation */}
                            {isActive && (
                                <motion.div
                                    layoutId="active-category-pill"
                                    className="absolute inset-0 bg-white rounded-full -z-10"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}

                            {/* Hover state glow for inactive tabs */}
                            {!isActive && (
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-white/0 -z-10"
                                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                                    transition={{ duration: 0.2 }}
                                />
                            )}

                            {/* Label */}
                            <span className="relative z-10">{category.label}</span>
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );
}
