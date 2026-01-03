import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, PenTool, BarChart3, Palette, X, Cpu, Zap, Activity } from 'lucide-react';

// --- CONFIGURATION ---
const PERSONAS = [
    {
        id: 'coder',
        label: 'DevBot',
        icon: Terminal,
        color: '#3b82f6', // Blue
        role: 'Full-Stack Engineer',
        stats: { speed: '98%', accuracy: '99%', tasks: '1.2k' },
        desc: 'Specialized in React, Node.js, and System Architecture.'
    },
    {
        id: 'writer',
        label: 'Scribe',
        icon: PenTool,
        color: '#f59e0b', // Amber
        role: 'Content Strategist',
        stats: { speed: '100%', accuracy: '94%', tasks: '850' },
        desc: 'Crafts compelling copy, blogs, and marketing emails.'
    },
    {
        id: 'analyst',
        label: 'Metric',
        icon: BarChart3,
        color: '#10b981', // Emerald
        role: 'Data Scientist',
        stats: { speed: '92%', accuracy: '99.9%', tasks: '3.4k' },
        desc: 'Processes large datasets to find actionable insights.'
    },
    {
        id: 'artist',
        label: 'Muse',
        icon: Palette,
        color: '#ec4899', // Pink
        role: 'Visual Designer',
        stats: { speed: '88%', accuracy: '95%', tasks: '420' },
        desc: 'Generates UI layouts, vector assets, and illustrations.'
    }
];

// 3D Spring Physics
const SPRING_3D = { type: "spring", stiffness: 200, damping: 20 };

export default function AgentPersonaDeck() {
    const [activeId, setActiveId] = useState(null);
    const activePersona = PERSONAS.find(p => p.id === activeId);

    return (
        <div className="relative w-full h-full bg-[#050505] flex items-center justify-center font-sans text-white overflow-hidden perspective-1000">

            {/* Background Grid */}
            <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            {/* --- THE 3D CARD DISPLAY --- */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[320px] h-[400px] flex items-end justify-center perspective-[1200px] z-20 pointer-events-none">
                <AnimatePresence mode="wait">
                    {activePersona && (
                        <motion.div
                            key={activePersona.id}
                            initial={{
                                opacity: 0,
                                rotateX: 45,   // Start tilted back
                                scale: 0.8,
                                y: 50
                            }}
                            animate={{
                                opacity: 1,
                                rotateX: 0,    // Stand up straight
                                scale: 1,
                                y: 0
                            }}
                            exit={{
                                opacity: 0,
                                rotateX: -20,  // Tilt forward slightly when leaving
                                scale: 0.9,
                                y: 20
                            }}
                            transition={SPRING_3D}
                            className="relative w-full bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto origin-bottom"
                        >

                            {/* Card Header (Color Block) */}
                            <div className="h-24 relative overflow-hidden" style={{ backgroundColor: `${activePersona.color}20` }}>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <activePersona.icon size={120} className="opacity-10 rotate-12" color={activePersona.color} />
                                </div>
                                {/* Close Button */}
                                <button
                                    onClick={() => setActiveId(null)}
                                    className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white/60 hover:text-white transition-colors backdrop-blur-md"
                                >
                                    <X size={14} />
                                </button>
                            </div>

                            {/* Avatar & Title */}
                            <div className="px-6 relative -mt-10">
                                <div className="w-20 h-20 rounded-2xl bg-[#0F0F0F] border-4 border-[#111] flex items-center justify-center shadow-lg mb-3">
                                    <activePersona.icon size={32} color={activePersona.color} />
                                </div>
                                <h2 className="text-xl font-bold tracking-tight">{activePersona.label}</h2>
                                <p className="text-sm text-white/40 font-medium">{activePersona.role}</p>
                            </div>

                            {/* Stats Grid */}
                            <div className="p-6 grid grid-cols-3 gap-2 text-center">
                                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                                    <div className="text-xs text-white/40 mb-1 flex justify-center"><Zap size={10} /></div>
                                    <div className="text-sm font-bold">{activePersona.stats.speed}</div>
                                </div>
                                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                                    <div className="text-xs text-white/40 mb-1 flex justify-center"><Activity size={10} /></div>
                                    <div className="text-sm font-bold">{activePersona.stats.accuracy}</div>
                                </div>
                                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                                    <div className="text-xs text-white/40 mb-1 flex justify-center"><Cpu size={10} /></div>
                                    <div className="text-sm font-bold">{activePersona.stats.tasks}</div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="px-6 pb-6">
                                <p className="text-xs text-white/50 leading-relaxed border-t border-white/5 pt-4">
                                    {activePersona.desc}
                                </p>
                            </div>

                        </motion.div>
                    )}
                </AnimatePresence>
            </div>


            {/* --- THE DOCK (Navigation) --- */}
            <div className="absolute bottom-10 z-30">
                <motion.div
                    layout
                    className="flex items-center gap-3 p-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
                >
                    {PERSONAS.map((persona) => {
                        const isActive = activeId === persona.id;
                        return (
                            <div key={persona.id} className="relative group">
                                {/* Tooltip */}
                                <AnimatePresence>
                                    {!activeId && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileHover={{ opacity: 1, y: 0 }}
                                            className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black border border-white/10 rounded-md text-[10px] whitespace-nowrap pointer-events-none"
                                        >
                                            {persona.label}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* The Dock Icon */}
                                <motion.button
                                    layout
                                    onClick={() => setActiveId(isActive ? null : persona.id)}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`
                           w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 relative
                           ${isActive ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'}
                        `}
                                >
                                    <persona.icon size={20} />

                                    {/* Active Dot Indicator */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-dot"
                                            className="absolute -bottom-2 w-1 h-1 bg-white rounded-full"
                                        />
                                    )}
                                </motion.button>
                            </div>
                        )
                    })}
                </motion.div>
            </div>

        </div>
    );
}
