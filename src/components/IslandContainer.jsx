import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mic, Pause, SkipForward, Smartphone, Bell, Music } from 'lucide-react';
import { SPRING } from '../lib/motion';

// --- Configuration ---
// Using our "Snappy" spring physics from the design system for that Apple feel
const SPRING_ISLAND = { type: "spring", stiffness: 400, damping: 30 };

// Content for our different states
const STATES = {
    IDLE: 'idle',
    NOTIFICATION: 'notification',
    CALL: 'call',
    MUSIC: 'music'
};

export default function DynamicIslandContainer() {
    const [mode, setMode] = useState(STATES.IDLE);

    // Auto-dismiss notifications after 3 seconds
    useEffect(() => {
        if (mode === STATES.NOTIFICATION) {
            const timer = setTimeout(() => setMode(STATES.IDLE), 3000);
            return () => clearTimeout(timer);
        }
    }, [mode]);

    return (
        <div className="relative w-full h-full overflow-hidden bg-black font-sans text-white select-none flex flex-col items-center pt-12">

            {/* --- BACKGROUND VIBE --- */}
            {/* Subtle gradient blob to give depth to the black void */}
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />


            {/* --- THE DYNAMIC ISLAND --- */}
            <motion.div
                layout
                transition={SPRING_ISLAND}
                className="relative bg-black border border-white/10 shadow-2xl overflow-hidden z-20"
                style={{
                    borderRadius: 32, // Always fully rounded
                    // Dynamic Width/Height based on mode
                    width: mode === STATES.IDLE ? 120 :
                        mode === STATES.NOTIFICATION ? 340 :
                            mode === STATES.CALL ? 360 :
                                mode === STATES.MUSIC ? 360 : 120,
                    height: mode === STATES.IDLE ? 36 :
                        mode === STATES.NOTIFICATION ? 60 :
                            mode === STATES.CALL ? 180 :
                                mode === STATES.MUSIC ? 180 : 36
                }}
            >
                {/* INNER CONTENT SWITCHER 
                   We use AnimatePresence to crossfade content while the container morphs.
                */}
                <AnimatePresence mode="wait">

                    {/* 1. IDLE STATE */}
                    {mode === STATES.IDLE && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center gap-2"
                        >
                            {/* Just two subtle sensor dots */}
                            <div className="w-2 h-2 rounded-full bg-white/20" />
                            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                        </motion.div>
                    )}

                    {/* 2. NOTIFICATION STATE */}
                    {mode === STATES.NOTIFICATION && (
                        <motion.div
                            key="notification"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-between px-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                    <Bell size={14} />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <span className="text-muted leading-tight text-[10px] uppercase tracking-wide">Silent Mode</span>
                                    <span className="text-primary text-sm font-medium leading-tight">On</span>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* 3. CALL STATE */}
                    {mode === STATES.CALL && (
                        <motion.div
                            key="call"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, filter: 'blur(10px)' }}
                            className="absolute inset-0 p-6 flex flex-col justify-between"
                        >
                            {/* Header */}
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
                                        className="w-12 h-12 rounded-full bg-gray-800 object-cover"
                                        alt="caller"
                                    />
                                    <div>
                                        <p className="text-muted text-[10px] uppercase tracking-wide">iPhone</p>
                                        <p className="text-primary text-lg font-medium">Mom</p>
                                    </div>
                                </div>
                                <div className="animate-pulse w-2 h-2 rounded-full bg-green-500 mt-2" />
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between gap-4 mt-4">
                                <button
                                    className="flex-1 h-12 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                                    onClick={() => setMode(STATES.IDLE)}
                                >
                                    <Phone size={20} className="rotate-[135deg]" />
                                </button>
                                <button className="flex-1 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Mic size={20} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* 4. MUSIC STATE */}
                    {mode === STATES.MUSIC && (
                        <motion.div
                            key="music"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 p-6 flex flex-col justify-between"
                        >
                            <div className="flex gap-4">
                                <motion.img
                                    layoutId="album-art"
                                    src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400&auto=format&fit=crop"
                                    className="w-16 h-16 rounded-xl object-cover shadow-lg"
                                />
                                <div className="flex flex-col justify-center flex-1">
                                    <h3 className="text-primary text-lg font-medium leading-none mb-1">Starboy</h3>
                                    <p className="text-muted text-sm">The Weeknd</p>
                                </div>
                                {/* Animated Waveform */}
                                <div className="flex items-end gap-1 h-8 pb-1">
                                    {[1, 2, 3, 4].map(i => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: [8, 16, 8] }}
                                            transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                                            className="w-1 bg-green-400 rounded-full"
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Progress Bar & Controls */}
                            <div className="space-y-3">
                                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "45%" }}
                                        transition={{ duration: 10, ease: "linear" }}
                                        className="h-full bg-white"
                                    />
                                </div>
                                <div className="flex justify-center gap-8 text-white">
                                    <SkipForward size={24} className="rotate-180 opacity-50" />
                                    <Pause size={24} fill="white" />
                                    <SkipForward size={24} />
                                </div>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </motion.div>



            {/* --- DEBUG CONTROLS (Floating at bottom) --- */}
            <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-3 p-1.5 sm:p-2 rounded-full glass-panel z-50">
                <ControlButton
                    isActive={mode === STATES.IDLE}
                    onClick={() => setMode(STATES.IDLE)}
                    icon={<Smartphone size={16} className="sm:w-[18px] sm:h-[18px]" />}
                    label="Idle"
                />
                <ControlButton
                    isActive={mode === STATES.NOTIFICATION}
                    onClick={() => setMode(STATES.NOTIFICATION)}
                    icon={<Bell size={16} className="sm:w-[18px] sm:h-[18px]" />}
                    label="Notify"
                />
                <ControlButton
                    isActive={mode === STATES.CALL}
                    onClick={() => setMode(STATES.CALL)}
                    icon={<Phone size={16} className="sm:w-[18px] sm:h-[18px]" />}
                    label="Call"
                />
                <ControlButton
                    isActive={mode === STATES.MUSIC}
                    onClick={() => setMode(STATES.MUSIC)}
                    icon={<Music size={16} className="sm:w-[18px] sm:h-[18px]" />}
                    label="Music"
                />
            </div>

        </div>
    );
}

// Helper for the bottom buttons - responsive with icon-only on mobile
function ControlButton({ icon, label, onClick, isActive }) {
    return (
        <button
            onClick={onClick}
            className={`
                flex items-center justify-center gap-0 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-medium font-mono uppercase tracking-wide transition-all
                ${isActive ? 'bg-white text-black' : 'hover:bg-white/10 text-white/40'}
            `}
        >
            {icon}
            <span className="hidden sm:inline">{label}</span>
        </button>
    )
}

