import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitPullRequest, RotateCcw, Play, Bot, CircleDot } from 'lucide-react';

// --- CONFIG ---
const ACTIVITIES = [
    {
        id: 1,
        type: 'status',
        color: '#eab308', // Yellow
        agent: 'Code Agent',
        action: 'moved from',
        from: 'Triage',
        to: 'In Progress'
    },
    {
        id: 2,
        type: 'pr',
        color: '#ffffff',
        agent: 'Code Agent',
        action: 'opened a',
        target: 'pull request'
    },
    {
        id: 3,
        type: 'status',
        color: '#22c55e', // Green
        agent: 'Code Agent',
        action: 'moved from',
        from: 'In Progress',
        to: 'In Review'
    },
    {
        id: 4,
        type: 'comment',
        color: '#3b82f6', // Blue
        agent: 'Code Agent',
        action: 'added a',
        target: 'comment'
    },
    {
        id: 5,
        type: 'status',
        color: '#10b981', // Emerald
        agent: 'Code Agent',
        action: 'moved from',
        from: 'In Review',
        to: 'Done'
    },
];

const SPRING = { type: 'spring', stiffness: 300, damping: 25 };

function StatusIcon({ color }) {
    return (
        <motion.div
            className="relative w-6 h-6 rounded-full border-2 flex items-center justify-center"
            style={{ borderColor: color }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={SPRING}
        >
            <motion.div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
            />
        </motion.div>
    );
}

function PRIcon() {
    return (
        <motion.div
            className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={SPRING}
        >
            <GitPullRequest size={14} className="text-white/80" />
        </motion.div>
    );
}

function ActivityItem({ activity, index, isLast }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...SPRING, delay: index * 0.1 }}
            className="flex gap-4"
        >
            {/* Icon + Connector Line */}
            <div className="flex flex-col items-center">
                {activity.type === 'status' ? (
                    <StatusIcon color={activity.color} />
                ) : (
                    <PRIcon />
                )}

                {/* Connector Line */}
                {!isLast && (
                    <motion.div
                        className="w-0.5 flex-1 min-h-[40px] bg-white/10"
                        initial={{ scaleY: 0, originY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                    />
                )}
            </div>

            {/* Content */}
            <motion.div
                className="flex-1 pb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + index * 0.1 }}
            >
                <p className="text-sm leading-relaxed">
                    <span className="text-white font-medium">{activity.agent}</span>
                    <span className="text-white/40"> {activity.action} </span>

                    {activity.type === 'status' ? (
                        <>
                            <span className="text-white/60 font-medium">{activity.from}</span>
                            <span className="text-white/40"> to </span>
                            <span className="text-white font-medium italic">{activity.to}</span>
                        </>
                    ) : (
                        <span className="text-white font-medium">{activity.target}</span>
                    )}
                </p>
            </motion.div>
        </motion.div>
    );
}

export default function AgentTimeline() {
    const [visibleCount, setVisibleCount] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        if (!isPlaying) return;

        if (visibleCount < ACTIVITIES.length) {
            const timer = setTimeout(() => {
                setVisibleCount(prev => prev + 1);
            }, 1200);
            return () => clearTimeout(timer);
        } else {
            setIsPlaying(false);
        }
    }, [isPlaying, visibleCount]);

    const startAnimation = () => {
        setVisibleCount(0);
        setIsPlaying(true);
    };

    const resetAnimation = () => {
        setVisibleCount(0);
        setIsPlaying(false);
    };

    return (
        <div className="relative w-full h-full bg-[#050505] flex flex-col items-center justify-center font-sans text-white overflow-hidden p-8">

            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.02] to-transparent" />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-12"
            >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <Bot size={20} className="text-white" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">Agent Activity</h2>
                    <p className="text-xs text-white/40">Native platform actions</p>
                </div>
            </motion.div>

            {/* Timeline Container */}
            <div className="w-full max-w-md relative z-10">
                <AnimatePresence>
                    {ACTIVITIES.slice(0, visibleCount).map((activity, index) => (
                        <ActivityItem
                            key={activity.id}
                            activity={activity}
                            index={index}
                            isLast={index === visibleCount - 1}
                        />
                    ))}
                </AnimatePresence>

                {/* Empty State */}
                {visibleCount === 0 && !isPlaying && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <CircleDot size={32} className="mx-auto text-white/10 mb-4" />
                        <p className="text-white/30 text-sm">No activity yet</p>
                    </motion.div>
                )}

                {/* Typing/Thinking Indicator */}
                <AnimatePresence>
                    {isPlaying && visibleCount < ACTIVITIES.length && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-3 ml-10 mt-2"
                        >
                            <div className="flex gap-1">
                                {[0, 1, 2].map(i => (
                                    <motion.div
                                        key={i}
                                        className="w-1.5 h-1.5 rounded-full bg-white/40"
                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                                    />
                                ))}
                            </div>
                            <span className="text-white/30 text-xs">Agent working...</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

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
                    {visibleCount === 0 ? 'Start Agent' : 'Replay'}
                </button>

                {visibleCount > 0 && !isPlaying && (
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
                Agents inhabit platforms natively
            </p>
        </div>
    );
}
