import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, User, FileText, Settings, ArrowRight, Command } from 'lucide-react';

// --- MOCK DATA ---
const RECENT_FILES = [
    { id: 1, title: "Q3 Financials", type: "Sheet", date: "Edited 2m ago", icon: FileText, color: "bg-green-500/20 text-green-400" },
    { id: 2, title: "Brand Guidelines", type: "PDF", date: "Edited 1h ago", icon: FileText, color: "bg-purple-500/20 text-purple-400" },
    { id: 3, title: "System Architecture", type: "Doc", date: "Edited 4h ago", icon: FileText, color: "bg-blue-500/20 text-blue-400" },
];

const PEOPLE = [
    { id: 1, name: "Credence Anderson", role: "Product Manager", avatar: "CA" },
    { id: 2, name: "Samantha D.", role: "Lead Designer", avatar: "SD" },
];

// --- PHYSICS ---
// A stiff, snappy spring for that "mechanical" feel
const TRANSITION = { type: "spring", stiffness: 200, damping: 25 };

export default function MorphingOmniSearch() {
    const [isOpen, setIsOpen] = useState(false);

    // Toggle function
    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <div className="relative w-full h-full bg-[#050505] flex items-center justify-center font-sans text-white p-4">

            {/* Background Grid for depth */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
            />

            {/* --- THE MORPHING CONTAINER --- */}
            <motion.div
                layout
                transition={TRANSITION}
                onClick={() => !isOpen && setIsOpen(true)}
                className={`relative z-10 flex flex-col overflow-hidden border border-white/10 shadow-2xl backdrop-blur-xl
          ${isOpen ? 'w-full max-w-2xl rounded-3xl bg-[#0F0F0F]' : 'w-96 rounded-full bg-[#111] cursor-text hover:border-white/20'}
        `}
                style={{
                    // We animate height dynamically via layout, but set constraints
                    height: isOpen ? 500 : 50
                }}
            >

                {/* --- 1. SEARCH HEADER (Always Visible) --- */}
                <motion.div
                    layout="position"
                    className="flex items-center gap-3 px-4 h-[50px] shrink-0 border-b border-transparent"
                    style={{ borderColor: isOpen ? 'rgba(255,255,255,0.05)' : 'transparent' }}
                >
                    <Search size={18} className="text-white/40" />

                    <input
                        className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-white/30 h-full w-full pointer-events-none"
                        placeholder="Search for anything..."
                        readOnly={!isOpen}
                        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
                    />

                    <AnimatePresence mode="wait">
                        {!isOpen ? (
                            <motion.div
                                key="shortcut"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-1"
                            >
                                <span className="text-[10px] text-white/20 border border-white/10 px-1.5 py-0.5 rounded">⌘ K</span>
                            </motion.div>
                        ) : (
                            <motion.button
                                key="close"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                                className="p-1 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                            >
                                <X size={16} />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </motion.div>


                {/* --- 2. EXPANDED CONTENT (Results) --- */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }} // Content fades in slightly after expand
                            className="flex-1 overflow-y-auto p-2"
                        >

                            {/* SECTION: FILTERS */}
                            <div className="flex gap-2 px-2 py-3 overflow-x-auto no-scrollbar">
                                {['All', 'Files', 'People', 'Workflows'].map(filter => (
                                    <button key={filter} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                                        {filter}
                                    </button>
                                ))}
                            </div>

                            {/* SECTION: SUGGESTIONS */}
                            <div className="px-2 mt-2">
                                <h3 className="text-[10px] uppercase tracking-wider text-white/30 mb-2 px-2">Suggestions</h3>
                                <div className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-400">
                                            <Command size={16} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Create new workflow</p>
                                            <p className="text-xs text-white/40">AI Assistance</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-50 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                </div>
                            </div>

                            {/* SECTION: PEOPLE */}
                            <div className="px-2 mt-6">
                                <h3 className="text-[10px] uppercase tracking-wider text-white/30 mb-2 px-2">People</h3>
                                <div className="space-y-1">
                                    {PEOPLE.map((person, i) => (
                                        <motion.div
                                            key={person.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 + (i * 0.05) }}
                                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium">
                                                {person.avatar}
                                            </div>
                                            <div>
                                                <p className="text-sm text-white/90">{person.name}</p>
                                                <p className="text-xs text-white/40">{person.role}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* SECTION: RECENT FILES */}
                            <div className="px-2 mt-6 pb-4">
                                <h3 className="text-[10px] uppercase tracking-wider text-white/30 mb-2 px-2">Recent Files</h3>
                                <div className="grid grid-cols-1 gap-1">
                                    {RECENT_FILES.map((file, i) => (
                                        <motion.div
                                            key={file.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 + (i * 0.05) }}
                                            className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-[#141414] hover:border-white/10 transition-colors cursor-pointer group"
                                        >
                                            <div className={`p-2 rounded-lg ${file.color}`}>
                                                <file.icon size={16} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center">
                                                    <p className="text-sm font-medium text-white/80 group-hover:text-white">{file.title}</p>
                                                    <span className="text-[10px] text-white/20">{file.type}</span>
                                                </div>
                                                <p className="text-xs text-white/40">{file.date}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="sticky bottom-0 left-0 right-0 p-3 mt-4 border-t border-white/5 bg-[#0F0F0F]/80 backdrop-blur-md flex justify-between items-center text-[10px] text-white/30">
                                <div className="flex gap-4">
                                    <span>Navigate ⇅</span>
                                    <span>Select ↵</span>
                                </div>
                                <Settings size={12} className="hover:text-white transition-colors cursor-pointer" />
                            </div>

                        </motion.div>
                    )}
                </AnimatePresence>

            </motion.div>
        </div>
    );
}
