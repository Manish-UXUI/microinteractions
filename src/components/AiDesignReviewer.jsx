import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

// --- MOCK DATA ---
const ISSUES = [
    { id: 1, x: 30, y: 40, label: "Typography", comment: "The font weight is too light for this background. Increase to Bold." },
    { id: 2, x: 70, y: 20, label: "Contrast", comment: "Low contrast in the top-right corner. Consider a gradient overlay." },
    { id: 3, x: 50, y: 80, label: "Composition", comment: "Subject is centered but static. Apply rule of thirds." }
];

export default function AiDesignReviewer() {
    const [status, setStatus] = useState('idle'); // idle | scanning | reviewing | fixed
    const [activeIssue, setActiveIssue] = useState(null);

    const startReview = () => {
        setStatus('scanning');

        // Simulate scanning sequence
        setTimeout(() => setStatus('reviewing'), 1500);
    };

    const handleFix = () => {
        setStatus('fixed');
        setActiveIssue(null);
    };

    const reset = () => {
        setStatus('idle');
    };

    return (
        <div className="relative w-full h-full bg-[#050505] flex items-center justify-center font-sans text-white overflow-hidden p-6 select-none">

            {/* Background Ambience */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className={`w-[600px] h-[600px] bg-purple-500/5 blur-[100px] rounded-full transition-all duration-1000 
            ${status === 'fixed' ? 'bg-green-500/5' : ''}
         `} />
            </div>

            {/* --- THE STAGE --- */}
            <div className="relative z-10 flex gap-8">

                {/* CARD 1: ORIGINAL (The one getting reviewed) */}
                <AnimatePresence mode="wait">
                    {status !== 'fixed' && (
                        <motion.div
                            key="original"
                            layoutId="card-container"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{
                                scale: status === 'scanning' ? 0.95 : 1,
                                opacity: 1,
                                filter: status === 'reviewing' ? 'brightness(0.6)' : 'brightness(1)'
                            }}
                            exit={{ x: -200, opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.5 }}
                            className="relative w-[320px] aspect-[4/5] bg-[#111] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group"
                        >
                            {/* The "Design" Content */}
                            <img
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
                                className="w-full h-full object-cover opacity-80"
                                alt="Original Design"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h2 className="text-3xl font-thin tracking-widest text-white/80 mix-blend-overlay">WINTER</h2>
                            </div>


                            {/* SCANNING OVERLAY */}
                            {status === 'scanning' && (
                                <motion.div
                                    initial={{ top: "-10%" }}
                                    animate={{ top: "110%" }}
                                    transition={{ duration: 1.5, ease: "linear" }}
                                    className="absolute left-0 right-0 h-1 bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,1)] z-20"
                                />
                            )}

                            {/* ISSUE MARKERS (The "Pins") */}
                            {status === 'reviewing' && ISSUES.map((issue, i) => (
                                <motion.button
                                    key={issue.id}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: i * 0.2, type: "spring" }}
                                    onClick={() => setActiveIssue(activeIssue === issue.id ? null : issue.id)}
                                    className={`absolute w-8 h-8 rounded-full flex items-center justify-center border transition-colors z-30
                                ${activeIssue === issue.id ? 'bg-white text-black border-white' : 'bg-black/50 text-white border-white/30 hover:bg-black/80'}
                            `}
                                    style={{ left: `${issue.x}%`, top: `${issue.y}%` }}
                                >
                                    <span className="text-xs font-bold">{i + 1}</span>
                                </motion.button>
                            ))}

                            {/* AI COMMENT BUBBLE (Popover) */}
                            <AnimatePresence>
                                {activeIssue && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="absolute bottom-4 left-4 right-4 bg-[#1a1a1a] border border-white/10 rounded-xl p-4 z-40 shadow-2xl backdrop-blur-xl"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400 mt-1">
                                                <Sparkles size={14} />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium text-white mb-1">
                                                    {ISSUES.find(i => i.id === activeIssue).label}
                                                </h4>
                                                <p className="text-xs text-white/50 leading-relaxed">
                                                    {ISSUES.find(i => i.id === activeIssue).comment}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </motion.div>
                    )}

                    {/* CARD 2: FIXED VERSION (Slides in) */}
                    {status === 'fixed' && (
                        <motion.div
                            key="fixed"
                            layoutId="card-container"
                            initial={{ x: 200, opacity: 0, scale: 0.8 }}
                            animate={{ x: 0, opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, type: "spring" }}
                            className="relative w-[320px] aspect-[4/5] bg-[#111] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                        >
                            {/* The "Better" Content */}
                            <img
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
                                className="w-full h-full object-cover filter brightness-110 contrast-125 saturate-0"
                                alt="Fixed Design"
                            />
                            <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 to-transparent">
                                <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Winter 2026</h2>
                                <p className="text-sm text-white/60">Join the movement.</p>
                            </div>

                            {/* Success Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="absolute top-4 right-4 px-3 py-1 bg-green-500/20 border border-green-500/30 text-green-400 text-xs rounded-full flex items-center gap-2"
                            >
                                <Check size={12} />
                                <span>Optimized</span>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>


            {/* --- CONTROL BAR (Top Right) --- */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex gap-2 z-50">
                <AnimatePresence mode="wait">
                    {status === 'idle' && (
                        <motion.button
                            key="start"
                            layout
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            onClick={startReview}
                            className="flex items-center gap-2 px-4 sm:px-5 py-2 bg-white text-black rounded-full font-medium text-sm hover:bg-gray-200 transition-colors shadow-lg shadow-white/5"
                        >
                            <Sparkles size={14} />
                            <span className="hidden sm:inline">AI Review</span>
                            <span className="sm:hidden">Review</span>
                        </motion.button>
                    )}

                    {status === 'reviewing' && (
                        <motion.button
                            key="fix"
                            layout
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            onClick={handleFix}
                            className="flex items-center gap-2 px-4 sm:px-5 py-2 bg-purple-600 text-white rounded-full font-medium text-sm hover:bg-purple-500 transition-colors shadow-lg shadow-purple-900/20"
                        >
                            <Sparkles size={14} />
                            <span className="hidden sm:inline">Fix Issues (3)</span>
                            <span className="sm:hidden">Fix (3)</span>
                        </motion.button>
                    )}

                    {status === 'fixed' && (
                        <motion.button
                            key="reset"
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            onClick={reset}
                            className="flex items-center gap-2 px-4 sm:px-5 py-2 bg-[#1a1a1a] text-white border border-white/10 rounded-full font-medium text-sm hover:bg-white/10 transition-colors"
                        >
                            <ArrowRight size={14} />
                            <span className="hidden sm:inline">Next Design</span>
                            <span className="sm:hidden">Next</span>
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
}
