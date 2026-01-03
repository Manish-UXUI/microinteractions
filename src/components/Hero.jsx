import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">

            {/* --- AMBIENT BACKGROUND EFFECTS --- */}

            {/* Spotlight / Stage Light - Creates depth and draws eye to title */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none opacity-50 mix-blend-screen"
            />

            {/* Secondary ambient glow for more depth */}
            <div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-white/[0.03] to-transparent blur-[80px] rounded-full pointer-events-none"
            />

            {/* Subtle Grain Texture - Film/high-end paper aesthetic */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* --- MAIN CONTENT --- */}
            <div className="relative z-10 flex flex-col items-center mt-8">

                {/* Release Badge - Modern SaaS trend */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-medium text-white/60 mb-6 hover:bg-white/[0.08] hover:border-white/15 transition-all duration-300 cursor-pointer"
                >
                    <Sparkles size={10} className="text-yellow-300/80" />
                    <span>v2.0: Agentic Flows Added</span>
                    <ArrowRight size={10} className="opacity-50 group-hover:opacity-70 group-hover:translate-x-0.5 transition-all duration-300" />
                </motion.div>

                {/* Hero Title - Gradient text reflecting spotlight */}
                <motion.h1
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-6xl md:text-8xl font-bold tracking-[-0.03em] mb-4"
                >
                    <span className="bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent">
                        Motion Primitives.
                    </span>
                </motion.h1>

                {/* Subtitle - Softer, more refined */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-lg md:text-xl text-white/40 max-w-xl font-light leading-relaxed"
                >
                    A curated museum of high-fidelity UI patterns. <br className="hidden md:block" />
                    Built with Framer Motion for the next generation of web apps.
                </motion.p>
            </div>

            {/* Subtle bottom fade for smooth transition to content */}
            <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-void to-transparent pointer-events-none" />
        </section>
    );
};

export default Hero;
