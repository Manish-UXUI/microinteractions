import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Bot, RotateCcw, Play, User, CheckCircle2, AlertCircle } from 'lucide-react';

// --- CONFIG ---
const SPRING = { type: 'spring', stiffness: 300, damping: 25 };
const SOFT_SPRING = { type: 'spring', stiffness: 200, damping: 30 };

const DELEGATION_STATES = [
    { status: 'pending', label: 'Pending', color: '#6b7280' },
    { status: 'in_progress', label: 'In Progress', color: '#eab308' },
    { status: 'completed', label: 'Completed', color: '#22c55e' },
];

function StatusBadge({ status, label, color, animate = false }) {
    return (
        <motion.div
            initial={animate ? { opacity: 0, y: -10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className="flex items-center gap-2"
        >
            <motion.div
                className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: color }}
                animate={status === 'in_progress' ? { rotate: 360 } : {}}
                transition={status === 'in_progress' ? { repeat: Infinity, duration: 2, ease: 'linear' } : {}}
            >
                {status === 'pending' && (
                    <Clock size={12} style={{ color }} />
                )}
                {status === 'in_progress' && (
                    <motion.div
                        className="w-3 h-3 rounded-full"
                        style={{ borderTop: `2px solid ${color}`, borderRight: `2px solid transparent` }}
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    />
                )}
                {status === 'completed' && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={SPRING}
                    >
                        <CheckCircle2 size={14} style={{ color }} />
                    </motion.div>
                )}
            </motion.div>
            <span className="text-sm font-medium" style={{ color }}>{label}</span>
        </motion.div>
    );
}

function HumanNode({ name, avatarUrl, isAccountable, animate = false }) {
    return (
        <motion.div
            initial={animate ? { opacity: 0, x: -20 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...SPRING, delay: 0.2 }}
            className="flex items-center gap-3 relative"
        >
            <div className="relative">
                <motion.div
                    className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 bg-white/10"
                    whileHover={{ scale: 1.05 }}
                    transition={SPRING}
                >
                    <img
                        src={avatarUrl}
                        alt={name}
                        className="w-full h-full object-cover"
                    />
                </motion.div>
                {isAccountable && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ ...SPRING, delay: 0.5 }}
                        className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white flex items-center justify-center"
                    >
                        <User size={10} className="text-black" />
                    </motion.div>
                )}
            </div>
            <div className="flex flex-col">
                <span className="text-white font-medium text-sm">{name}</span>
                {isAccountable && (
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-[10px] text-white/40 uppercase tracking-wider"
                    >
                        Accountable
                    </motion.span>
                )}
            </div>
        </motion.div>
    );
}

function AgentNode({ name, animate = false }) {
    return (
        <motion.div
            initial={animate ? { opacity: 0, x: -20 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...SPRING, delay: 0.4 }}
            className="flex items-center gap-3 ml-8"
        >
            {/* Connector Line */}
            <motion.div
                className="absolute left-5 w-0.5 h-8 bg-white/10"
                style={{ top: 'calc(100% + 4px)', marginLeft: '-4px' }}
                initial={{ scaleY: 0, originY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
            />

            <motion.div
                className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                transition={SPRING}
            >
                <Bot size={20} className="text-white" />
            </motion.div>
            <div className="flex flex-col">
                <span className="text-white font-medium text-sm">{name}</span>
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-[10px] text-white/40 uppercase tracking-wider"
                >
                    Delegated
                </motion.span>
            </div>
        </motion.div>
    );
}

function DelegationConnector({ animate = false }) {
    return (
        <motion.div
            className="relative flex items-center ml-5"
            initial={animate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
        >
            <motion.div
                className="w-0.5 h-8 bg-white/20"
                initial={{ scaleY: 0, originY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
            />
            <motion.div
                className="absolute left-0 bottom-0 w-3 h-0.5 bg-white/20"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.2 }}
            />
        </motion.div>
    );
}

export default function AgentAccountability() {
    const [stateIndex, setStateIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showDelegation, setShowDelegation] = useState(false);

    const currentState = DELEGATION_STATES[stateIndex];

    useEffect(() => {
        if (!isPlaying) return;

        // First show delegation
        if (!showDelegation) {
            const timer = setTimeout(() => {
                setShowDelegation(true);
            }, 600);
            return () => clearTimeout(timer);
        }

        // Then cycle through states
        if (stateIndex < DELEGATION_STATES.length - 1) {
            const timer = setTimeout(() => {
                setStateIndex(prev => prev + 1);
            }, 1500);
            return () => clearTimeout(timer);
        } else {
            setIsPlaying(false);
        }
    }, [isPlaying, showDelegation, stateIndex]);

    const startAnimation = () => {
        setStateIndex(0);
        setShowDelegation(false);
        setIsPlaying(true);
    };

    const resetAnimation = () => {
        setStateIndex(0);
        setShowDelegation(false);
        setIsPlaying(false);
    };

    const isInitialState = stateIndex === 0 && !showDelegation && !isPlaying;

    return (
        <div className="relative w-full h-full bg-[#0a0a0a] flex flex-col items-center justify-center font-sans text-white overflow-hidden p-8">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.02] to-transparent" />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-12"
            >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <AlertCircle size={20} className="text-white" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">Accountability Chain</h2>
                    <p className="text-xs text-white/40">Humans remain accountable</p>
                </div>
            </motion.div>

            {/* Delegation Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SOFT_SPRING}
                className="relative w-full max-w-md p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm"
            >
                {/* Status Badge */}
                <div className="mb-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentState.status}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={SPRING}
                        >
                            <StatusBadge
                                status={currentState.status}
                                label={currentState.label}
                                color={currentState.color}
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Human Node */}
                <HumanNode
                    name="Yann"
                    avatarUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                    isAccountable={true}
                    animate={isPlaying}
                />

                {/* Delegation Connector + Agent */}
                <AnimatePresence>
                    {showDelegation && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <DelegationConnector animate={true} />
                            <AgentNode name="Code Agent" animate={true} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Accountability Notice */}
                <AnimatePresence>
                    {showDelegation && stateIndex >= 1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ delay: 0.3 }}
                            className="mt-6 pt-4 border-t border-white/5"
                        >
                            <div className="flex items-start gap-2">
                                <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <User size={10} className="text-white/60" />
                                </div>
                                <p className="text-xs text-white/40 leading-relaxed">
                                    <span className="text-white/60 font-medium">Yann</span> remains accountable for all actions.
                                    <span className="text-white/60 font-medium"> Code Agent</span> executes, but responsibility stays with the human.
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Controls */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-8 flex gap-3"
            >
                <button
                    onClick={startAnimation}
                    disabled={isPlaying}
                    className={`
                        flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all
                        ${isPlaying
                            ? 'bg-white/5 text-white/30 cursor-not-allowed'
                            : 'bg-white text-black hover:bg-gray-200'
                        }
                    `}
                >
                    <Play size={16} fill={isPlaying ? 'transparent' : 'black'} />
                    {isInitialState ? 'Start Demo' : 'Replay'}
                </button>

                {!isInitialState && !isPlaying && (
                    <button
                        onClick={resetAnimation}
                        className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <RotateCcw size={16} />
                    </button>
                )}
            </motion.div>

            {/* Helper Text */}
            <p className="absolute bottom-20 text-[10px] text-white/20 uppercase tracking-widest font-mono">
                An agent cannot be held accountable
            </p>
        </div>
    );
}
