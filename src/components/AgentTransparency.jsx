import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Video, Settings, FileText, Brain, CheckCircle2, Loader2, ChevronDown, ChevronRight, Eye, Code, Terminal, Zap } from 'lucide-react';

// --- CONFIG ---
const SPRING = { type: 'spring', stiffness: 300, damping: 25 };

const AGENT_STEPS = [
    {
        id: 1,
        type: 'message',
        content: "I'll analyze the video to understand the issue with the due date row property not showing in the issue list when enabled.",
        delay: 0,
    },
    {
        id: 2,
        type: 'action',
        icon: 'video',
        label: 'Analyzed video',
        detail: 'ScreenRecording_07-14-2025 15-35-14_1.mp4',
        expandable: true,
        delay: 800,
    },
    {
        id: 3,
        type: 'message',
        content: "Now I'll self-assign this issue and start investigating the codebase to understand the iOS app structure and locate the relevant code",
        delay: 1600,
    },
    {
        id: 4,
        type: 'action',
        icon: 'settings',
        label: 'Set environment',
        detail: 'encom-app',
        expandable: false,
        delay: 2200,
    },
    {
        id: 5,
        type: 'message',
        content: "Now let me explore the iOS app structure to understand how the issue list and due date display are implemented.",
        delay: 2800,
    },
    {
        id: 6,
        type: 'action',
        icon: 'file',
        label: 'Viewed file',
        detail: 'mobile-ios/Data/Sources/Data/Issue List/Is...',
        expandable: true,
        delay: 3400,
    },
    {
        id: 7,
        type: 'thinking',
        delay: 4000,
    },
];

// --- Thinking Indicator ---
const ThinkingIndicator = () => {
    return (
        <div className="flex items-center gap-3 py-2">
            <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                <motion.div
                    className="grid grid-cols-3 gap-[2px]"
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                    transition={{ repeat: Infinity, duration: 0.8, repeatType: 'reverse' }}
                >
                    {[...Array(9)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="w-[3px] h-[3px] rounded-[1px] bg-white/60"
                            animate={{
                                opacity: [0.3, 1, 0.3],
                                scale: [0.8, 1, 0.8],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 1.2,
                                delay: i * 0.1,
                                ease: 'easeInOut',
                            }}
                        />
                    ))}
                </motion.div>
            </div>
            <span className="text-white/70 text-sm">Thinking...</span>
        </div>
    );
};

// --- Action Item ---
const ActionItem = ({ icon, label, detail, expandable, expanded, onToggle }) => {
    const IconComponent = {
        video: Video,
        settings: Settings,
        file: FileText,
        code: Code,
        terminal: Terminal,
        eye: Eye,
    }[icon] || FileText;

    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={SPRING}
            className="group"
        >
            <div
                className={`flex items-center gap-3 py-2 ${expandable ? 'cursor-pointer' : ''}`}
                onClick={expandable ? onToggle : undefined}
            >
                <div className="w-7 h-7 rounded-lg bg-violet-500/20 flex items-center justify-center">
                    <IconComponent size={14} className="text-violet-400" />
                </div>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-violet-400 font-medium text-sm">{label}</span>
                    <span className="text-white/40 text-sm truncate">{detail}</span>
                </div>
                {expandable && (
                    <motion.div
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={SPRING}
                        className="text-white/30"
                    >
                        <ChevronDown size={14} />
                    </motion.div>
                )}
            </div>
            <AnimatePresence>
                {expanded && expandable && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={SPRING}
                        className="overflow-hidden ml-10"
                    >
                        <div className="py-2 px-3 bg-white/5 rounded-lg text-xs text-white/50 font-mono">
                            <div className="flex items-center gap-2 mb-1">
                                <Terminal size={10} className="text-white/30" />
                                <span className="text-white/30">Execution details</span>
                            </div>
                            <div className="text-emerald-400/70">✓ Completed successfully</div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// --- Message Bubble ---
const MessageBubble = ({ content }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className="py-2"
        >
            <p className="text-white/60 text-sm leading-relaxed">{content}</p>
        </motion.div>
    );
};

// --- Status Badge ---
const StatusBadge = ({ status }) => {
    const statusConfig = {
        thinking: { color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', label: 'Thinking', icon: Brain },
        executing: { color: 'bg-violet-500/20 text-violet-400 border-violet-500/30', label: 'Executing', icon: Zap },
        waiting: { color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', label: 'Waiting', icon: Loader2 },
        complete: { color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', label: 'Complete', icon: CheckCircle2 },
    };

    const config = statusConfig[status] || statusConfig.thinking;
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.color}`}
        >
            <motion.div
                animate={status === 'thinking' || status === 'waiting' ? { rotate: 360 } : {}}
                transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
            >
                <Icon size={12} />
            </motion.div>
            <span>{config.label}</span>
        </motion.div>
    );
};

// --- Main Component ---
const AgentTransparency = () => {
    const [visibleSteps, setVisibleSteps] = useState([]);
    const [expandedItems, setExpandedItems] = useState({});
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentStatus, setCurrentStatus] = useState('waiting');

    const startAnimation = () => {
        setVisibleSteps([]);
        setExpandedItems({});
        setIsAnimating(true);
        setCurrentStatus('executing');

        AGENT_STEPS.forEach((step, index) => {
            setTimeout(() => {
                setVisibleSteps(prev => [...prev, step]);

                // Update status based on step type
                if (step.type === 'thinking') {
                    setCurrentStatus('thinking');
                } else if (step.type === 'action') {
                    setCurrentStatus('executing');
                }

                // End animation after last step
                if (index === AGENT_STEPS.length - 1) {
                    setTimeout(() => {
                        setIsAnimating(true); // Keep animating for thinking state
                    }, 500);
                }
            }, step.delay);
        });
    };

    const resetAnimation = () => {
        setVisibleSteps([]);
        setExpandedItems({});
        setIsAnimating(false);
        setCurrentStatus('waiting');
    };

    const toggleExpanded = (id) => {
        setExpandedItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    return (
        <div className="w-full max-w-xl mx-auto p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-600/20 border border-violet-500/30 flex items-center justify-center">
                        <Brain size={20} className="text-violet-400" />
                    </div>
                    <div>
                        <h3 className="text-white font-medium text-sm">Agent Transparency</h3>
                        <p className="text-white/40 text-xs">Internal state visibility</p>
                    </div>
                </div>
                <StatusBadge status={currentStatus} />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 mb-6">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={startAnimation}
                    disabled={isAnimating && currentStatus === 'thinking'}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white/80 text-sm font-medium transition-colors disabled:opacity-50"
                >
                    <Play size={14} />
                    <span>Run Demo</span>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={resetAnimation}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 text-sm font-medium transition-colors"
                >
                    <RotateCcw size={14} />
                    <span>Reset</span>
                </motion.button>
            </div>

            {/* Agent Output Container */}
            <motion.div
                layout
                className="relative bg-[#0c0c0c] rounded-2xl border border-white/10 overflow-hidden"
            >
                {/* Gradient Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none" />

                {/* Content */}
                <div className="relative p-5 min-h-[320px] max-h-[400px] overflow-y-auto custom-scrollbar">
                    <AnimatePresence mode="popLayout">
                        {visibleSteps.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center h-64 text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                                    <Eye size={24} className="text-white/20" />
                                </div>
                                <p className="text-white/30 text-sm">Click "Run Demo" to see agent transparency in action</p>
                                <p className="text-white/20 text-xs mt-2">Watch how agents communicate their internal state</p>
                            </motion.div>
                        ) : (
                            <div className="space-y-1">
                                {visibleSteps.map((step) => (
                                    <motion.div
                                        key={step.id}
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={SPRING}
                                    >
                                        {step.type === 'message' && (
                                            <MessageBubble content={step.content} />
                                        )}
                                        {step.type === 'action' && (
                                            <ActionItem
                                                icon={step.icon}
                                                label={step.label}
                                                detail={step.detail}
                                                expandable={step.expandable}
                                                expanded={expandedItems[step.id]}
                                                onToggle={() => toggleExpanded(step.id)}
                                            />
                                        )}
                                        {step.type === 'thinking' && (
                                            <ThinkingIndicator />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Bottom Gradient Fade */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0c0c0c] to-transparent pointer-events-none" />
            </motion.div>

            {/* Info Footer */}
            <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-md bg-violet-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Zap size={10} className="text-violet-400" />
                    </div>
                    <div>
                        <p className="text-white/50 text-xs leading-relaxed">
                            <span className="text-white/70 font-medium">Transparency Principle:</span> Agents should clearly indicate whether they're thinking, waiting, executing, or finished. Users can inspect reasoning and tool calls.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentTransparency;
