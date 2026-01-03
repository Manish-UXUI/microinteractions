import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Image as ImageIcon, FileText, Globe, Terminal, Send, Mic } from 'lucide-react';

// --- CONFIG ---
const SKILLS = [
    { id: 'vision', label: 'Vision', icon: ImageIcon, color: '#8b5cf6', desc: 'Analyze images' }, // Violet
    { id: 'data', label: 'Data', icon: FileText, color: '#10b981', desc: 'Process files' },       // Emerald
    { id: 'browse', label: 'Browse', icon: Globe, color: '#3b82f6', desc: 'Search web' },         // Blue
    { id: 'code', label: 'Code', icon: Terminal, color: '#f59e0b', desc: 'Run scripts' },        // Amber
];

const SPRING_MENU = { type: "spring", stiffness: 300, damping: 25 };

export default function SkillDeck() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSkill, setActiveSkill] = useState(null); // The skill currently being hovered
    const [attachedSkill, setAttachedSkill] = useState(null); // The skill selected
    const [inputText, setInputText] = useState("");

    const handleAttach = (skill) => {
        setAttachedSkill(skill);
        setIsOpen(false);
        setActiveSkill(null);
    };

    const removeAttachment = (e) => {
        e.stopPropagation();
        setAttachedSkill(null);
    };

    return (
        <div className="relative w-full h-full bg-[#050505] flex flex-col items-center justify-end pb-20 font-sans text-white overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className={`w-[800px] h-[400px] bg-white/5 blur-[100px] rounded-full transition-colors duration-700
            ${activeSkill ? 'opacity-40' : 'opacity-10'}
         `}
                    style={{ backgroundColor: activeSkill?.color }}
                />
            </div>

            {/* --- THE INTERFACE CONTAINER --- */}
            <div className="relative z-20 w-full max-w-2xl px-6">

                {/* 1. THE SKILL DECK (Menu) */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={SPRING_MENU}
                            className="absolute bottom-[110%] left-6 mb-4 grid grid-cols-2 gap-3 w-64"
                        >
                            {SKILLS.map((skill, i) => (
                                <motion.button
                                    key={skill.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => handleAttach(skill)}
                                    onMouseEnter={() => setActiveSkill(skill)}
                                    onMouseLeave={() => setActiveSkill(null)}
                                    className="group relative flex flex-col items-start p-3 rounded-2xl bg-[#111] border border-white/10 hover:bg-white/5 transition-colors overflow-hidden text-left"
                                >
                                    {/* Hover Gradient Background */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                                        style={{ backgroundColor: skill.color }}
                                    />

                                    <div className="p-2 rounded-full bg-white/5 mb-2 group-hover:scale-110 transition-transform" style={{ color: skill.color }}>
                                        <skill.icon size={18} />
                                    </div>
                                    <span className="text-sm font-medium text-white/90">{skill.label}</span>
                                    <span className="text-[10px] text-white/40">{skill.desc}</span>
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>


                {/* 2. THE INPUT BAR */}
                <motion.div
                    layout
                    className={`
            relative flex items-center gap-3 p-2 bg-[#0F0F0F] border rounded-[2rem] shadow-2xl transition-all duration-300
            ${activeSkill ? 'border-opacity-50' : 'border-white/10'}
          `}
                    style={{
                        borderColor: activeSkill ? activeSkill.color : 'rgba(255,255,255,0.1)',
                        boxShadow: activeSkill ? `0 0 30px -10px ${activeSkill.color}40` : 'none'
                    }}
                >

                    {/* THE "+" TOGGLE BUTTON */}
                    <motion.button
                        layout
                        onClick={() => setIsOpen(!isOpen)}
                        className={`
              w-10 h-10 rounded-full flex items-center justify-center transition-colors z-20
              ${isOpen ? 'bg-white text-black' : 'bg-white/10 text-white hover:bg-white/20'}
            `}
                    >
                        <motion.div
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Plus size={20} />
                        </motion.div>
                    </motion.button>


                    {/* ATTACHED SKILL CHIP (Shows if something is selected) */}
                    <AnimatePresence mode="popLayout">
                        {attachedSkill && (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0, width: 0 }}
                                animate={{ opacity: 1, scale: 1, width: "auto" }}
                                exit={{ opacity: 0, scale: 0, width: 0 }}
                                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-white/5 border border-white/10 whitespace-nowrap overflow-hidden"
                            >
                                <attachedSkill.icon size={14} style={{ color: attachedSkill.color }} />
                                <span className="text-xs font-medium" style={{ color: attachedSkill.color }}>
                                    {attachedSkill.label} Mode
                                </span>
                                <button
                                    onClick={removeAttachment}
                                    className="ml-1 p-0.5 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <X size={10} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>


                    {/* TEXT INPUT FIELD */}
                    <div className="flex-1 relative h-10">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder={
                                activeSkill ? `Ask Agent to ${activeSkill.desc.toLowerCase()}...` :
                                    attachedSkill ? `Message ${attachedSkill.label} Agent...` :
                                        "Message Agent..."
                            }
                            className="w-full h-full bg-transparent border-none outline-none text-sm text-white placeholder-white/30 transition-all"
                        />
                    </div>


                    {/* RIGHT SIDE ACTIONS */}
                    <div className="flex items-center gap-2 pr-2">
                        {!inputText && !attachedSkill && (
                            <button className="p-2 text-white/40 hover:text-white transition-colors">
                                <Mic size={20} />
                            </button>
                        )}

                        <button
                            className={`
                   p-2 rounded-full transition-all duration-300
                   ${inputText || attachedSkill ? 'bg-white text-black scale-100' : 'bg-white/5 text-white/20 scale-90'}
                `}
                        >
                            <Send size={18} fill={inputText || attachedSkill ? "black" : "transparent"} />
                        </button>
                    </div>

                </motion.div>

                {/* Helper Hint */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isOpen ? 1 : 0 }}
                    className="absolute -bottom-8 left-6 text-[10px] text-white/30 uppercase tracking-widest"
                >
                    Select an agent capability
                </motion.p>

            </div>
        </div>
    );
}
