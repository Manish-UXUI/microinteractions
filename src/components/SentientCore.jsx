import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, X, Sparkles } from 'lucide-react';

// --- VISUAL CONFIG ---
// The gradients that create the "Oil" look
const GRADIENT_A = "conic-gradient(from 0deg, #1a1a1a, #4a4a4a, #1a1a1a)";
const GRADIENT_B = "conic-gradient(from 180deg, #000000, #333333, #000000)";
const IRIDESCENCE = "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(147,51,234,0.2))";

export default function SentientCore() {
    const [state, setState] = useState('idle'); // idle | listening | processing | speaking
    const [transcript, setTranscript] = useState("");

    // Refs for animating the SVG filter manually for performance
    const turbulenceRef = useRef(null);

    // --- THE LIQUID LOOP ---
    // We animate the SVG 'baseFrequency' to make the liquid boil
    useEffect(() => {
        let animationFrameId;
        let time = 0;

        const animateLiquid = () => {
            time += 0.005;
            if (turbulenceRef.current) {
                // Change frequency based on state
                // const speed = state === 'listening' ? 0.02 : state === 'processing' ? 0.08 : 0.002; // Unused but logic is implicit in animate frame
                const volatility = state === 'listening' ? 0.02 : 0.005;

                // This creates the flowing distortion
                const freqX = volatility + Math.sin(time) * 0.01;
                const freqY = volatility + Math.cos(time) * 0.01;

                turbulenceRef.current.setAttribute('baseFrequency', `${freqX} ${freqY}`);
            }
            animationFrameId = requestAnimationFrame(animateLiquid);
        };

        animateLiquid();
        return () => cancelAnimationFrame(animationFrameId);
    }, [state]);


    const startListening = () => {
        setState('listening');
        setTranscript("");

        // Simulate Voice Input Sequence
        setTimeout(() => {
            setTranscript("Create a");
        }, 800);
        setTimeout(() => {
            setTranscript("Create a dark mode dashboard");
        }, 1500);
        setTimeout(() => {
            setTranscript("Create a dark mode dashboard for analytics.");
            setState('processing');
        }, 2500);

        // Simulate Response
        setTimeout(() => {
            setState('speaking');
        }, 4000);
    };

    const reset = () => {
        setState('idle');
        setTranscript("");
    };

    return (
        <div className="relative w-full h-full bg-[#050505] flex flex-col items-center justify-center font-sans text-white overflow-hidden select-none">

            {/* SVG FILTER DEFINITION (Hidden) */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <filter id="liquid-distortion">
                    <feTurbulence
                        ref={turbulenceRef}
                        type="fractalNoise"
                        baseFrequency="0.01 0.01"
                        numOctaves="3"
                        result="noise"
                    />
                    <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale="40"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </svg>

            {/* --- THE CORE --- */}
            <div className="relative z-10 flex flex-col items-center gap-12">

                {/* The Animated Sphere */}
                <motion.div
                    layout
                    onClick={state === 'idle' ? startListening : reset}
                    className="relative w-48 h-48 sm:w-64 sm:h-64 cursor-pointer group"
                    animate={{
                        scale: state === 'listening' ? 1.1 : state === 'processing' ? 0.8 : 1,
                        rotate: state === 'processing' ? 360 : 0
                    }}
                    transition={{
                        scale: { type: "spring", stiffness: 100, damping: 10 },
                        rotate: { duration: 1, repeat: Infinity, ease: "linear" }
                    }}
                >
                    {/* The "Gooey" Container applying the filter */}
                    <div className="absolute inset-0 rounded-full overflow-hidden" style={{ filter: 'url(#liquid-distortion)' }}>

                        {/* Layer 1: Base Gradient */}
                        <div className="absolute inset-[-50%] w-[200%] h-[200%] animate-spin-slow opacity-80"
                            style={{ background: GRADIENT_A }} />

                        {/* Layer 2: Counter Gradient */}
                        <div className="absolute inset-[-50%] w-[200%] h-[200%] animate-spin-reverse opacity-60 mix-blend-exclusion"
                            style={{ background: GRADIENT_B }} />

                        {/* Layer 3: Color/Iridescence */}
                        <motion.div
                            className="absolute inset-0 opacity-40 mix-blend-overlay"
                            animate={{ opacity: state === 'listening' ? 0.8 : 0.4 }}
                            style={{ background: IRIDESCENCE }}
                        />
                    </div>

                    {/* Reflection / Gloss (Static) */}
                    <div className="absolute top-4 left-10 w-12 h-6 bg-white/10 blur-xl rounded-full transform -rotate-45" />
                    <div className="absolute bottom-6 right-10 w-8 h-8 bg-purple-500/20 blur-xl rounded-full" />

                </motion.div>

                {/* --- UI OVERLAY --- */}
                <div className="h-24 flex flex-col items-center justify-center text-center space-y-4">

                    {/* IDLE STATE */}
                    {state === 'idle' && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                        >
                            <Mic size={18} className="text-white/60 group-hover:text-white" />
                            <span className="text-sm font-medium text-white/60 group-hover:text-white">Tap to Speak</span>
                        </motion.button>
                    )}

                    {/* LISTENING / TRANSCRIPT */}
                    {(state === 'listening' || state === 'processing') && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <p className="text-2xl font-light tracking-tight text-white/90 min-h-[2rem]">
                                {transcript}
                                {state === 'listening' && <span className="animate-pulse w-0.5 h-5 bg-white inline-block ml-1 align-middle" />}
                            </p>
                            {state === 'processing' && (
                                <div className="flex gap-1">
                                    <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1 bg-white/40 rounded-full" />
                                    <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-1 bg-white/40 rounded-full" />
                                    <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-1 bg-white/40 rounded-full" />
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* SPEAKING / RESULT */}
                    {state === 'speaking' && (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className="relative w-[90vw] max-w-[400px] bg-[#111] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col gap-4"
                        >
                            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                                    <Sparkles size={16} />
                                </div>
                                <span className="text-sm font-medium">Generating Dashboard...</span>
                                <button onClick={reset} className="ml-auto text-white/40 hover:text-white"><X size={16} /></button>
                            </div>

                            {/* Skeleton Loader for the "generated" content */}
                            <div className="space-y-3 opacity-50">
                                <div className="h-32 bg-white/5 rounded-lg border border-white/5 border-dashed flex items-center justify-center">
                                    <span className="text-xs text-white/20">Preview Rendering</span>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-8 w-24 bg-white/10 rounded" />
                                    <div className="h-8 w-24 bg-white/5 rounded" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                </div>
            </div>

            {/* Footer Hint - Hidden on mobile to avoid nav overlap */}
            <div className="absolute bottom-8 text-xs text-white/20 font-mono hidden sm:block">
                RARE.AI // VISUAL CORE v1.0
            </div>

        </div>
    );
}
