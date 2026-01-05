import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const letterVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
};

const Typewriter = ({ text, delay = 0, speed = 0.05, className }) => {
    // Split text into words to prevent breaking words across lines
    const words = text.split(' ');

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: speed, delayChildren: delay }
        })
    };

    return (
        <motion.span
            style={{ display: 'inline-block' }}
            variants={container}
            initial="hidden"
            animate="visible"
            className={className}
        >
            {words.map((word, wordIndex) => (
                <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                    {Array.from(word).map((char, charIndex) => (
                        <motion.span
                            variants={letterVariants}
                            key={charIndex}
                            style={{ display: 'inline-block' }}
                            transition={{ type: "spring", damping: 12, stiffness: 100 }}
                        >
                            {char}
                        </motion.span>
                    ))}
                    {/* Add space after word if it's not the last word */}
                    {wordIndex < words.length - 1 && (
                        <motion.span
                            variants={letterVariants}
                            style={{ display: 'inline-block' }}
                        >
                            &nbsp;
                        </motion.span>
                    )}
                </span>
            ))}
        </motion.span>
    );
};

const Hero = () => {
    return (
        <section className="relative w-full min-h-[40vh] sm:min-h-[50vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 overflow-hidden">

            {/* --- AMBIENT BACKGROUND EFFECTS --- */}

            {/* Spotlight / Stage Light - Creates depth and draws eye to title */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[200px] sm:h-[300px] md:h-[400px] bg-white/5 blur-[80px] sm:blur-[100px] md:blur-[120px] rounded-full pointer-events-none opacity-50 mix-blend-screen"
            />

            {/* Secondary ambient glow for more depth */}
            <div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] md:w-[500px] h-[200px] sm:h-[250px] md:h-[300px] bg-gradient-to-b from-white/[0.03] to-transparent blur-[60px] sm:blur-[70px] md:blur-[80px] rounded-full pointer-events-none"
            />

            {/* Subtle Grain Texture - Film/high-end paper aesthetic */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* --- MAIN CONTENT --- */}
            <div className="relative z-10 flex flex-col items-center mt-0 sm:mt-0">

                {/* Release Badge - Modern SaaS trend */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.5 }}
                    className="group inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] sm:text-[11px] font-medium text-white/60 mb-4 sm:mb-6 hover:bg-white/[0.08] hover:border-white/15 transition-all duration-300 cursor-pointer"
                >
                    <Sparkles size={10} className="text-yellow-300/80" />
                    <span>v2.0: Agentic Flows Added</span>
                    <ArrowRight size={10} className="opacity-50 group-hover:opacity-70 group-hover:translate-x-0.5 transition-all duration-300" />
                </motion.div>

                {/* Hero Title - Gradient Typewriter */}
                <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-[-0.03em] mb-3 sm:mb-4 px-2">
                    <span className="bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-transparent">
                        <Typewriter text="Motion Primitives." delay={0.1} />
                    </span>
                </h1>

                {/* Subtitle - Word-based reveal */}
                <motion.div
                    className="text-sm sm:text-base md:text-lg lg:text-xl text-white/40 max-w-[90%] sm:max-w-2xl font-light leading-relaxed flex flex-col items-center gap-0.5 sm:gap-1 px-2"
                >
                    <Typewriter text="A curated museum of high-fidelity UI patterns." delay={1.0} speed={0.015} />
                    <div className="max-w-[300px] sm:max-w-none">
                        <Typewriter text="Built with Framer Motion for the next generation of web apps." delay={1.8} speed={0.015} />
                    </div>
                </motion.div>
            </div>

            {/* Subtle bottom fade for smooth transition to content */}
            <div className="absolute bottom-0 w-full h-16 sm:h-24 bg-gradient-to-t from-void to-transparent pointer-events-none" />
        </section>
    );
};

export default Hero;
