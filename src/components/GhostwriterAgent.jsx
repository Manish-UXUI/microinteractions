import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug, CheckCircle2, Terminal, Loader2 } from 'lucide-react';

// --- CONFIG ---
const INITIAL_CODE = [
    { id: 1, text: "function calculateFactorial(n) {", type: 'neutral' },
    { id: 2, text: "  let result = 1;", type: 'neutral' },
    { id: 3, text: "  // BUG: Infinite loop risk if n < 0", type: 'comment' },
    { id: 4, text: "  while (n != 1) {", type: 'bug' },  // <--- The Error
    { id: 5, text: "    result = result * n;", type: 'bug' },
    { id: 6, text: "  }", type: 'bug' },
    { id: 7, text: "  return result;", type: 'neutral' },
    { id: 8, text: "}", type: 'neutral' }
];

const FIXED_CODE_LINES = [
    "  if (n < 0) return undefined;",
    "  while (n > 1) {",
    "    result *= n--;",
    "  }"
];

export default function GhostwriterAgent() {
    const [status, setStatus] = useState('idle'); // idle | scanning | fixing | success
    const [lines, setLines] = useState(INITIAL_CODE);

    const startDebug = () => {
        setStatus('scanning');

        // Step 1: Scanning Simulation (1.5s)
        setTimeout(() => {
            setStatus('fixing');

            // Step 2: Remove the "bug" lines
            setLines(prev => prev.filter(l => l.type !== 'bug'));

            // Step 3: After streaming animation completes, show success
            setTimeout(() => {
                setStatus('success');
            }, 3500);
        }, 1500);
    };

    const resetDemo = () => {
        setStatus('idle');
        setLines(INITIAL_CODE);
    };

    return (
        <div className="relative w-full h-full bg-[#050505] flex items-center justify-center font-mono text-sm text-white select-none p-8">

            {/* EDITOR WINDOW */}
            <div className="w-full max-w-2xl bg-[#0F0F0F] rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">

                {/* Header / Toolbar */}
                <div className="h-12 border-b border-white/5 bg-[#141414] flex items-center justify-between px-4">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/20" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20" />
                    </div>
                    <span className="text-white/30 text-xs">factorial.js</span>

                    <div className="flex items-center gap-2">
                        {status === 'idle' ? (
                            <button
                                onClick={startDebug}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-red-400 text-xs transition-colors"
                            >
                                <Bug size={12} />
                                <span>Debug</span>
                            </button>
                        ) : status === 'success' ? (
                            <button
                                onClick={resetDemo}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-green-500/10 hover:bg-green-500/20 text-green-400 text-xs transition-colors"
                            >
                                <CheckCircle2 size={12} />
                                <span>Fixed ✓</span>
                            </button>
                        ) : (
                            <div className="flex items-center gap-2 px-3 py-1.5 text-white/40 text-xs">
                                <Loader2 size={12} className="animate-spin" />
                                <span>{status === 'scanning' ? 'Scanning...' : 'Writing...'}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Code Content */}
                <div className="p-6 overflow-hidden relative min-h-[280px]">
                    <AnimatePresence mode="popLayout">
                        {lines.map((line, i) => (
                            <motion.div
                                layout="position"
                                key={line.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{
                                    opacity: status === 'scanning' && line.type === 'bug' ? 0.4 : 1,
                                    backgroundColor: status === 'scanning' && line.type === 'bug' ? 'rgba(239, 68, 68, 0.1)' : 'transparent'
                                }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                transition={{ duration: 0.3 }}
                                className="flex gap-4 leading-7"
                            >
                                <span className="text-white/10 w-6 text-right select-none">{i + 1}</span>
                                <span className={`
                        ${line.type === 'comment' ? 'text-white/30 italic' :
                                        line.type === 'bug' ? 'text-red-300' : 'text-blue-100'}
                    `}>
                                    {line.text}
                                </span>
                            </motion.div>
                        ))}

                        {/* THE GHOSTWRITER STREAMING SECTION */}
                        {status === 'fixing' && (
                            <motion.div
                                layout="position"
                                key="ghostwriter-block"
                                className="flex flex-col"
                            >
                                {FIXED_CODE_LINES.map((text, idx) => (
                                    <TypewriterLine
                                        key={idx}
                                        text={text}
                                        delay={idx * 800}
                                        lineNumber={lines.filter(l => l.type !== 'bug').length + idx}
                                    />
                                ))}
                            </motion.div>
                        )}

                        {/* If success, show the fixed lines statically */}
                        {status === 'success' && FIXED_CODE_LINES.map((text, idx) => (
                            <motion.div
                                layout="position"
                                key={`fixed-${idx}`}
                                className="flex gap-4 leading-7"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <span className="text-green-500/30 w-6 text-right">+</span>
                                <span className="text-green-400">{text}</span>
                            </motion.div>
                        ))}

                    </AnimatePresence>
                </div>

                {/* Terminal / Status Footer */}
                <div className="h-10 bg-black border-t border-white/5 flex items-center px-4 gap-3 text-xs font-mono">
                    <Terminal size={12} className="text-white/30" />
                    <AnimatePresence mode="wait">
                        {status === 'idle' && (
                            <motion.span
                                key="idle"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-white/30"
                            >
                                Ready
                            </motion.span>
                        )}
                        {status === 'scanning' && (
                            <motion.span
                                key="scanning"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-yellow-500"
                            >
                                ⚠ Warning: Potential Infinite Loop detected at line 4
                            </motion.span>
                        )}
                        {status === 'fixing' && (
                            <motion.span
                                key="fixing"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-blue-400"
                            >
                                Agent: Refactoring loop condition...
                            </motion.span>
                        )}
                        {status === 'success' && (
                            <motion.span
                                key="success"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-green-500"
                            >
                                ✓ Tests Passed: 5/5 assertions true.
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </div>
    );
}

// Sub-component for the character-by-character typing effect
function TypewriterLine({ text, delay }) {
    const [displayedText, setDisplayedText] = useState('');
    const [isCursorVisible, setIsCursorVisible] = useState(true);
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        // Blink cursor
        const cursorInterval = setInterval(() => setIsCursorVisible(v => !v), 500);

        // Start typing after delay
        const startTimeout = setTimeout(() => {
            setIsTyping(true);
            let currentIndex = 0;
            const typeInterval = setInterval(() => {
                if (currentIndex <= text.length) {
                    setDisplayedText(text.slice(0, currentIndex));
                    currentIndex++;
                } else {
                    clearInterval(typeInterval);
                    setIsTyping(false);
                }
            }, 30); // Typing speed (ms per char)
            return () => clearInterval(typeInterval);
        }, delay);

        return () => {
            clearInterval(cursorInterval);
            clearTimeout(startTimeout);
        };
    }, [text, delay]);

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3, delay: delay / 1000 }}
            className="flex gap-4 leading-7 bg-green-500/5"
        >
            <span className="text-green-500/30 w-6 text-right select-none">+</span>
            <span className="text-green-400">
                {displayedText}
                {(isTyping || displayedText.length < text.length) && (
                    <span
                        className={`inline-block w-2 h-4 bg-green-400 ml-0.5 align-middle transition-opacity ${isCursorVisible ? 'opacity-100' : 'opacity-0'
                            }`}
                    />
                )}
            </span>
        </motion.div>
    );
}
