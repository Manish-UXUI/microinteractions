import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Eye, Code, Cpu, GitBranch, Play, Terminal, CheckCircle2, Loader2 } from 'lucide-react';

// --- CONFIGURATION ---
const NODE_WIDTH = 64;
const NODE_HEIGHT = 64;

// The Layout of our Agentic Flow
const NODES = [
    { id: 'trigger', type: 'trigger', label: 'Start URL', x: 50, y: 200, icon: Globe },
    { id: 'scrape', type: 'action', label: 'Scraper', x: 250, y: 200, icon: Eye },
    { id: 'router', type: 'condition', label: 'Analyze', x: 450, y: 200, icon: GitBranch },
    { id: 'path_a', type: 'agent', label: 'Design AI', x: 650, y: 100, icon: Cpu }, // Upper path
    { id: 'path_b', type: 'agent', label: 'Code AI', x: 650, y: 300, icon: Terminal }, // Lower path
    { id: 'merge', type: 'action', label: 'Compiler', x: 850, y: 200, icon: Code },
];

// The connections between nodes
const EDGES = [
    { from: 'trigger', to: 'scrape' },
    { from: 'scrape', to: 'router' },
    { from: 'router', to: 'path_a' }, // Branch 1
    { from: 'router', to: 'path_b' }, // Branch 2
    { from: 'path_a', to: 'merge' },
    { from: 'path_b', to: 'merge' },
];

const LOGS = [
    { step: 1, node: 'trigger', msg: "Received URL: www.awwwards.com" },
    { step: 2, node: 'scrape', msg: "Headless Browser launched..." },
    { step: 3, node: 'scrape', msg: "DOM extracted. Screenshot captured." },
    { step: 4, node: 'router', msg: "Analyzing complexity: HIGH." },
    { step: 5, node: 'router', msg: "Routing to parallel processing." },
    { step: 6, node: 'path_a', msg: "Agent A: Extracting Color Palette & Typography..." },
    { step: 7, node: 'path_b', msg: "Agent B: Analyzing Component Structure..." },
    { step: 8, node: 'path_a', msg: "Palette found: #000000, #FFFFFF, #FF4D00" },
    { step: 9, node: 'merge', msg: "Merging Design System with Structure..." },
    { step: 10, node: 'merge', msg: "React Component Generated Successfully." },
];

export default function AgenticFlowVisualizer() {
    const [activeStep, setActiveStep] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [logs, setLogs] = useState([]);

    // Simulation Loop
    useEffect(() => {
        if (!isRunning) return;

        if (activeStep < LOGS.length) {
            const timeout = setTimeout(() => {
                setLogs(prev => [...prev, LOGS[activeStep]]);
                setActiveStep(prev => prev + 1);
            }, 1200); // Speed of the flow
            return () => clearTimeout(timeout);
        } else {
            setIsRunning(false);
        }
    }, [isRunning, activeStep]);

    const startFlow = () => {
        setLogs([]);
        setActiveStep(0);
        setIsRunning(true);
    };

    // Helper to determine if a node is currently active
    const getNodeStatus = (nodeId) => {
        if (activeStep === 0) return 'idle';
        const currentLog = LOGS[activeStep - 1];
        if (!currentLog) return 'completed';

        if (currentLog.node === nodeId) return 'active';
        // If the node appeared in past logs, it's done
        if (LOGS.slice(0, activeStep).some(l => l.node === nodeId)) return 'completed';
        return 'idle';
    };

    return (
        <div className="relative w-full h-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col md:flex-row">

            {/* --- CANVAS AREA (The Flow) --- */}
            <div className="flex-1 relative flex items-center justify-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-black">

                {/* Background Grid */}
                <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '24px 24px' }}
                />

                {/* The Graph Container */}
                <div className="relative w-[1000px] h-[500px] scale-75 md:scale-90 origin-center">

                    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                        {EDGES.map((edge, i) => {
                            const startNode = NODES.find(n => n.id === edge.from);
                            const endNode = NODES.find(n => n.id === edge.to);

                            // Calculate control points for smooth bezier curves
                            const midX = (startNode.x + endNode.x) / 2;

                            return (
                                <g key={i}>
                                    {/* Base Line */}
                                    <path
                                        d={`M ${startNode.x + 32} ${startNode.y + 32} C ${midX} ${startNode.y + 32} ${midX} ${endNode.y + 32} ${endNode.x - 32} ${endNode.y + 32}`}
                                        fill="none"
                                        stroke="#333"
                                        strokeWidth="2"
                                    />

                                    {/* Active Signal (The "Data Packet" moving) */}
                                    {isRunning && getNodeStatus(edge.from) === 'completed' && getNodeStatus(edge.to) !== 'completed' && (
                                        <motion.circle
                                            r="4"
                                            fill="#fff"
                                        >
                                            <animateMotion
                                                dur="1s"
                                                repeatCount="indefinite"
                                                path={`M ${startNode.x + 32} ${startNode.y + 32} C ${midX} ${startNode.y + 32} ${midX} ${endNode.y + 32} ${endNode.x - 32} ${endNode.y + 32}`}
                                            />
                                        </motion.circle>
                                    )}
                                </g>
                            );
                        })}
                    </svg>

                    {/* Render Nodes */}
                    {NODES.map((node) => {
                        const status = getNodeStatus(node.id);
                        const Icon = node.icon;

                        return (
                            <motion.div
                                key={node.id}
                                className={`absolute w-16 h-16 rounded-xl border flex items-center justify-center z-10 transition-colors duration-500
                  ${status === 'idle' ? 'bg-black border-white/10 text-white/40' :
                                        status === 'active' ? 'bg-white text-black border-white shadow-[0_0_30px_rgba(255,255,255,0.3)]' :
                                            'bg-[#111] border-green-500/50 text-green-500'}
                `}
                                style={{ left: node.x, top: node.y }}
                                initial={{ scale: 0 }}
                                animate={{ scale: status === 'active' ? 1.1 : 1 }}
                            >
                                <Icon size={24} />

                                {/* Status Pulse Ring */}
                                {status === 'active' && (
                                    <span className="absolute -inset-2 rounded-xl border border-white/20 animate-ping" />
                                )}

                                {/* Node Label */}
                                <span className={`absolute -bottom-8 whitespace-nowrap text-xs font-mono
                   ${status === 'active' ? 'text-white' : 'text-white/30'}
                `}>
                                    {node.label}
                                </span>

                                {/* Status Icon Badge */}
                                {status === 'completed' && (
                                    <div className="absolute -top-2 -right-2 bg-black border border-green-500 rounded-full p-0.5">
                                        <CheckCircle2 size={10} className="text-green-500" />
                                    </div>
                                )}
                            </motion.div>
                        )
                    })}

                </div>

                {/* Start Button Overlay */}
                {!isRunning && activeStep === 0 && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startFlow}
                        className="absolute bottom-12 flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold tracking-tight shadow-2xl z-50 hover:bg-gray-200 transition-colors"
                    >
                        <Play size={20} fill="black" />
                        INITIALIZE AGENT SWARM
                    </motion.button>
                )}
            </div>


            {/* --- SIDEBAR (The Brain/Logs) --- */}
            <div className="w-full md:w-96 bg-[#090909] border-t md:border-t-0 md:border-l border-white/10 flex flex-col font-mono text-sm max-h-[40vh] md:max-h-full">

                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/50 backdrop-blur">
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="text-white/60 uppercase tracking-widest text-xs">System Status</span>
                    </div>
                    <span className="text-white/40">{isRunning ? 'PROCESSING' : 'IDLE'}</span>
                </div>

                {/* Log Stream */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <AnimatePresence mode="popLayout">
                        {logs.map((log, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex gap-4"
                            >
                                <span className="text-white/20">{`00:${log.step < 10 ? '0' + log.step : log.step}`}</span>
                                <div className="flex-1">
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded border mb-1 inline-block
                    ${log.node === 'trigger' ? 'border-blue-500/30 text-blue-400' :
                                            log.node === 'router' ? 'border-purple-500/30 text-purple-400' :
                                                log.node === 'merge' ? 'border-green-500/30 text-green-400' :
                                                    'border-white/20 text-white/60'}
                  `}>
                                        {log.node.toUpperCase()}
                                    </span>
                                    <p className="text-white/80 leading-relaxed text-xs">{log.msg}</p>
                                </div>
                            </motion.div>
                        ))}

                        {/* Typing Indicator */}
                        {isRunning && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex gap-4 mt-2"
                            >
                                <span className="text-white/20">--:--</span>
                                <div className="flex items-center gap-2 text-white/40">
                                    <Loader2 size={12} className="animate-spin" />
                                    <span>Agent Thinking...</span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/5 bg-black/50">
                    <div className="flex justify-between text-xs text-white/30">
                        <span>CPU: 12%</span>
                        <span>MEM: 440MB</span>
                        <span>LATENCY: 42ms</span>
                    </div>
                </div>

            </div>
        </div>
    );
}
