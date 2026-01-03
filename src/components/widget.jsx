import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, User } from 'lucide-react';

// --- Configuration & Data ---
const PROFILES = [
    {
        id: 1,
        name: "Wired",
        sub: "Project",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
        bg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1920&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Niek Roosen",
        sub: "Project",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop",
        bg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1920&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Nina Warink",
        sub: "Next",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1000&auto=format&fit=crop",
        bg: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1920&auto=format&fit=crop"
    }
];

// Spring config for that "snappy" feel
const SPRING_TRANSITION = { type: "spring", stiffness: 300, damping: 30 };
// A slightly softer spring for the background zoom so it doesn't jitter while dragging
const ZOOM_TRANSITION = { type: "spring", stiffness: 120, damping: 20 };

export default function PixelPerfectWidget() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false); // Controls "Edit Mode"

    // CHANGED: Default to 1.0 (Normal scale) instead of 0.5 (Half size)
    const [sliderValue, setSliderValue] = useState(1.0);
    const [isHovered, setIsHovered] = useState(false);

    const activeProfile = PROFILES[currentIndex];

    // NEW: Reset zoom when switching profiles or closing the widget
    useEffect(() => {
        if (!isExpanded) {
            setSliderValue(1.0);
        }
    }, [currentIndex, isExpanded]);

    const handleNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % PROFILES.length);
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev - 1 + PROFILES.length) % PROFILES.length);
    };

    return (
        <div className="relative w-full h-full overflow-hidden bg-black font-sans text-white select-none">

            {/* --- Background Layer --- */}
            <AnimatePresence mode='popLayout'>
                <motion.img
                    key={activeProfile.id}
                    src={activeProfile.bg}
                    initial={{ opacity: 0, scale: 1.2 }}

                    // UPDATED: Bind scale to sliderValue
                    animate={{
                        opacity: 1,
                        scale: sliderValue
                    }}

                    exit={{ opacity: 0 }}
                    // UPDATED: Use specific zoom transition
                    transition={ZOOM_TRANSITION}
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                    style={{ originX: 0.5, originY: 0.5 }} // Ensure zoom happens from center
                />
            </AnimatePresence>


            {/* --- Main UI Container --- */}
            <div className="absolute inset-0 flex items-center justify-center z-10">

                {/* The Widget Pill */}
                <motion.div
                    layout
                    transition={SPRING_TRANSITION}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className={`relative flex items-center bg-black/80 backdrop-blur-md rounded-full shadow-2xl overflow-visible
            ${isExpanded ? 'h-16 pl-2 pr-2' : 'h-14 cursor-pointer'} 
          `}
                    style={{ minWidth: isExpanded ? 320 : 180 }} // Base widths
                    onClick={() => !isExpanded && setIsExpanded(true)}
                >

                    {/* --- CONTENT: NAVIGATION MODE --- */}
                    {!isExpanded && (
                        <motion.div
                            className="flex items-center justify-between w-full px-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {/* Left Arrow (Only visible on hover) */}
                            <motion.button
                                animate={{ width: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
                                className="overflow-hidden mr-2 text-white/60 hover:text-white"
                                onClick={handlePrev}
                            >
                                <div className="p-2 bg-white/10 rounded-full">
                                    <ChevronLeft size={16} />
                                </div>
                            </motion.button>

                            {/* Profile Info */}
                            <div className="flex items-center gap-3 mx-2">
                                <motion.img
                                    layoutId="avatar"
                                    src={activeProfile.image}
                                    className="w-8 h-8 rounded-full object-cover border border-white/20"
                                />
                                <motion.div layoutId="text-content" className="flex flex-col items-start min-w-[80px]">
                                    <span className="text-[10px] uppercase tracking-wider text-white/50 leading-none mb-0.5">{activeProfile.sub}</span>
                                    <span className="text-sm font-medium leading-none">{activeProfile.name}</span>
                                </motion.div>
                            </div>

                            {/* Right Arrow (Only visible on hover) */}
                            <motion.button
                                animate={{ width: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
                                className="overflow-hidden ml-2 text-white/60 hover:text-white"
                                onClick={handleNext}
                            >
                                <div className="p-2 bg-white/10 rounded-full">
                                    <ChevronRight size={16} />
                                </div>
                            </motion.button>
                        </motion.div>
                    )}


                    {/* --- CONTENT: EXPANDED (SLIDER) MODE --- */}
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="flex items-center w-full gap-4 px-2"
                        >
                            {/* Mini Avatar on left */}
                            <motion.img
                                layoutId="avatar"
                                src={activeProfile.image}
                                className="w-8 h-8 rounded-full object-cover opacity-80"
                            />

                            {/* Custom Slider Track */}
                            <div className="flex-1 relative h-10 flex items-center group">
                                {/* Track Lines (Dots) */}
                                <div className="absolute inset-0 flex items-center justify-between px-1 pointer-events-none">
                                    {[...Array(15)].map((_, i) => (
                                        <div key={i} className={`w-0.5 h-0.5 rounded-full ${i % 5 === 0 ? 'bg-white/40 h-1 w-1' : 'bg-white/10'}`} />
                                    ))}
                                </div>

                                {/* Range Input (Invisible overlay for interaction) */}
                                <input
                                    type="range"
                                    min="1.0" // UPDATED: Min scale 1 (full screen)
                                    max="3.0" // UPDATED: Max scale 3 (zoomed)
                                    step="0.1"
                                    value={sliderValue}
                                    onChange={(e) => setSliderValue(parseFloat(e.target.value))}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                                />

                                {/* The Draggable Knob Visual */}
                                <motion.div
                                    className="absolute h-8 w-8 bg-white rounded-full flex items-center justify-center shadow-lg pointer-events-none z-10"
                                    // UPDATED MATH: ((Value - Min) / (Max - Min)) * 100
                                    style={{ left: `${((sliderValue - 1.0) / 2.0) * 100}%`, x: '-50%' }}
                                    layout
                                >
                                    <div className="w-4 h-4 text-black"><User size={16} fill="black" /></div>
                                </motion.div>
                            </div>

                            {/* Value Display */}
                            <span className="text-sm font-mono text-white w-8 text-right">{Number(sliderValue).toFixed(1)}</span>
                        </motion.div>
                    )}

                    {/* --- THE CLOSE BUTTON --- */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.button
                                initial={{ scale: 0, x: -20 }}
                                animate={{ scale: 1, x: 50 }} // Pops out to the right
                                exit={{ scale: 0, x: -10 }}
                                transition={SPRING_TRANSITION}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsExpanded(false);
                                }}
                                className="absolute right-0 h-10 w-10 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white hover:bg-white/20 border border-white/10"
                            >
                                <X size={16} />
                            </motion.button>
                        )}
                    </AnimatePresence>

                </motion.div>
            </div>
        </div>
    );
}