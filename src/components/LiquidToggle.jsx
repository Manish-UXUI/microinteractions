import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

const SPRING_LIQUID = { type: 'spring', stiffness: 500, damping: 30 };

export default function LiquidToggle() {
    const [isOn, setIsOn] = useState(false);

    return (
        <div className="relative w-full h-full bg-black flex flex-col items-center justify-center gap-12 font-sans text-white overflow-hidden">

            {/* Background Reactive Glow */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                    background: isOn
                        ? 'radial-gradient(circle at center, rgba(251, 191, 36, 0.1) 0%, transparent 50%)'
                        : 'radial-gradient(circle at center, rgba(99, 102, 241, 0.1) 0%, transparent 50%)'
                }}
                transition={{ duration: 0.5 }}
            />

            {/* State Label */}
            <motion.div
                className="text-center"
                animate={{ opacity: 1 }}
                key={isOn ? 'on' : 'off'}
            >
                <motion.p
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-4xl font-bold tracking-tight"
                >
                    {isOn ? 'Light Mode' : 'Dark Mode'}
                </motion.p>
                <p className="text-white/40 text-sm mt-2">Click the toggle to switch</p>
            </motion.div>

            {/* The Toggle */}
            <button
                onClick={() => setIsOn(!isOn)}
                className="relative w-32 h-16 rounded-full p-1.5 cursor-pointer focus:outline-none"
            >
                {/* Track Background */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{
                        backgroundColor: isOn ? 'rgba(251, 191, 36, 0.3)' : 'rgba(255, 255, 255, 0.1)',
                        borderColor: isOn ? 'rgba(251, 191, 36, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                    }}
                    style={{ border: '1px solid' }}
                    transition={{ duration: 0.3 }}
                />

                {/* Liquid Blob Background Effect */}
                <motion.div
                    className="absolute inset-1 rounded-full overflow-hidden"
                    animate={{
                        background: isOn
                            ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                            : 'linear-gradient(135deg, #1f2937 0%, #111827 100%)'
                    }}
                />

                {/* The Knob */}
                <motion.div
                    className="relative w-[52px] h-[52px] rounded-full flex items-center justify-center shadow-lg z-10"
                    layout
                    transition={SPRING_LIQUID}
                    animate={{
                        x: isOn ? 64 : 0,
                        backgroundColor: isOn ? '#ffffff' : '#374151',
                        boxShadow: isOn
                            ? '0 0 20px rgba(251, 191, 36, 0.5)'
                            : '0 4px 12px rgba(0, 0, 0, 0.3)'
                    }}
                >
                    <motion.div
                        initial={false}
                        animate={{ rotate: isOn ? 180 : 0 }}
                        transition={SPRING_LIQUID}
                    >
                        {isOn ? (
                            <Sun size={24} className="text-amber-500" />
                        ) : (
                            <Moon size={24} className="text-white/60" />
                        )}
                    </motion.div>
                </motion.div>
            </button>

            {/* Decorative Elements */}
            <div className="flex gap-4 text-xs font-mono uppercase tracking-widest text-white/20">
                <span className={!isOn ? 'text-white/60' : ''}>Dark</span>
                <span>•</span>
                <span className={isOn ? 'text-amber-400/60' : ''}>Light</span>
            </div>
        </div>
    );
}
