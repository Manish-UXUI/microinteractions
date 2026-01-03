import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPRING } from '../lib/motion';

// --- Configuration ---
const SPRING_FEEDBACK = { type: "spring", stiffness: 400, damping: 30 };

const STATES = {
    IDLE: 'idle',
    MENTIONED: 'mentioned',
    THINKING: 'thinking',
    RESPONDING: 'responding'
};

// Animated dots for the typing indicator
function ThinkingDots() {
    return (
        <div className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-white/60"
                    animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [0.8, 1, 0.8]
                    }}
                    transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
}

// Grid pattern for the thinking indicator
function ThinkingGrid() {
    return (
        <div className="grid grid-cols-3 gap-0.5 w-5 h-5">
            {[...Array(9)].map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-[2px] bg-white/40"
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [0.9, 1, 0.9]
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.08,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
}

// Timer component
function Timer({ seconds }) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return (
        <span className="text-white/40 font-mono text-sm tabular-nums">
            {mins}:{secs.toString().padStart(2, '0')}
        </span>
    );
}

export default function AgentFeedback() {
    const [state, setState] = useState(STATES.IDLE);
    const [timer, setTimer] = useState(0);
    const [showResponse, setShowResponse] = useState(false);
    const intervalRef = useRef(null);

    // Auto cycle through states for demo
    useEffect(() => {
        const cycle = async () => {
            // Start at idle, then simulate mention
            await new Promise(r => setTimeout(r, 1500));
            setState(STATES.MENTIONED);

            // Agent noticed, starts thinking
            await new Promise(r => setTimeout(r, 800));
            setState(STATES.THINKING);

            // Show response after "thinking"
            await new Promise(r => setTimeout(r, 4000));
            setState(STATES.RESPONDING);
            setShowResponse(true);

            // Reset after showing response
            await new Promise(r => setTimeout(r, 3000));
            setShowResponse(false);
            setState(STATES.IDLE);
            setTimer(0);
        };

        cycle();
        const mainInterval = setInterval(cycle, 10000);
        return () => clearInterval(mainInterval);
    }, []);

    // Timer for thinking state
    useEffect(() => {
        if (state === STATES.THINKING) {
            setTimer(0);
            intervalRef.current = setInterval(() => {
                setTimer(t => t + 1);
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [state]);

    return (
        <div className="relative w-full h-full overflow-hidden bg-[#0d0d0d] font-sans text-white select-none flex items-center justify-center">

            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/3 blur-[150px] rounded-full pointer-events-none" />

            {/* Chat Container */}
            <motion.div
                layout
                transition={SPRING_FEEDBACK}
                className="w-[420px] bg-[#1a1a1a] rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/50"
            >
                {/* Header - Agent Connected */}
                <motion.div
                    className="flex items-center gap-2.5 px-5 py-4 border-b border-white/5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <motion.div
                        className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center"
                        animate={state !== STATES.IDLE ? {
                            boxShadow: ['0 0 0 0 rgba(251, 146, 60, 0)', '0 0 0 4px rgba(251, 146, 60, 0.3)', '0 0 0 0 rgba(251, 146, 60, 0)']
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <svg viewBox="0 0 24 24" fill="white" className="w-3 h-3">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" fill="none" />
                        </svg>
                    </motion.div>
                    <span className="text-white/90 font-medium text-sm">Coding Agent</span>
                    <motion.span
                        className="text-green-400/80 text-sm"
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        connected
                    </motion.span>
                </motion.div>

                {/* Chat Content */}
                <div className="p-5 space-y-4 min-h-[180px]">

                    {/* User Message */}
                    <AnimatePresence mode="wait">
                        {state !== STATES.IDLE && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={SPRING.snappy}
                                className="flex items-start gap-3"
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-600 to-zinc-700 flex items-center justify-center overflow-hidden border border-white/10">
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                                        alt="user"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-white/90 font-medium text-sm">karri</span>
                                        <span className="text-white/30 text-xs">just now</span>
                                    </div>
                                    <p className="text-white/70 text-sm">
                                        <span className="text-violet-400">@codingagent</span> can you take a look at this bug?
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Agent Thinking Indicator - THE INSTANT FEEDBACK */}
                    <AnimatePresence mode="wait">
                        {state === STATES.THINKING && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={SPRING.snappy}
                                className="flex items-center justify-between pl-11"
                            >
                                <div className="flex items-center gap-3">
                                    <ThinkingGrid />
                                    <div className="flex items-center gap-2">
                                        <span className="text-white/50 text-sm">Thinking</span>
                                        <ThinkingDots />
                                    </div>
                                </div>
                                <Timer seconds={timer} />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Agent Response */}
                    <AnimatePresence>
                        {showResponse && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={SPRING.smooth}
                                className="flex items-start gap-3"
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" fill="none" />
                                    </svg>
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-white/90 font-medium text-sm">Coding Agent</span>
                                        <span className="text-white/30 text-xs">just now</span>
                                    </div>
                                    <motion.p
                                        className="text-white/70 text-sm leading-relaxed"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        I found the issue! The <code className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded text-xs">null check</code> is missing on line 42. I'll fix that now.
                                    </motion.p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Debug Controls */}
            <div className="absolute bottom-8 flex gap-2 p-2 rounded-full glass-panel z-50">
                <ControlButton
                    isActive={state === STATES.IDLE}
                    onClick={() => {
                        setState(STATES.IDLE);
                        setShowResponse(false);
                        setTimer(0);
                    }}
                    label="Idle"
                />
                <ControlButton
                    isActive={state === STATES.MENTIONED}
                    onClick={() => setState(STATES.MENTIONED)}
                    label="Mention"
                />
                <ControlButton
                    isActive={state === STATES.THINKING}
                    onClick={() => {
                        setState(STATES.THINKING);
                        setShowResponse(false);
                    }}
                    label="Thinking"
                />
                <ControlButton
                    isActive={state === STATES.RESPONDING}
                    onClick={() => {
                        setState(STATES.RESPONDING);
                        setShowResponse(true);
                    }}
                    label="Response"
                />
            </div>
        </div>
    );
}

function ControlButton({ label, onClick, isActive }) {
    return (
        <button
            onClick={onClick}
            className={`
                px-4 py-2 rounded-full text-xs font-medium font-mono uppercase tracking-wide transition-all
                ${isActive ? 'bg-white text-black' : 'hover:bg-white/10 text-white/40'}
            `}
        >
            {label}
        </button>
    );
}
