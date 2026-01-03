import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PixelPerfectWidget from './widget';
import DynamicIslandContainer from './IslandContainer';
import MorphingReceiptButton from './MorphingReceipt';
import SkillDeck from './SkillDeck';
import MagneticDock from './MagneticDock';
import LiquidToggle from './LiquidToggle';
import MentionAutocomplete from './MentionAutocomplete';
import ChatBubbles from './ChatBubbles';
import RadialMenu from './RadialMenu';
import AgentFeedback from './AgentFeedback';
import AgentTimeline from './AgentTimeline';
import AgentTransparency from './AgentTransparency';
import GhostwriterAgent from './GhostwriterAgent';
import MorphingOmniSearch from './MorphingOmniSearch';
import AiDesignReviewer from './AiDesignReviewer';
import AgentPersonaDeck from './AgentPersonaDeck';
import SentientCore from './SentientCore';

const StageModal = ({ selectedId, onClose, onNavigate, totalItems = 17 }) => {
    const canGoPrev = selectedId > 0;
    const canGoNext = selectedId < totalItems - 1;

    const handlePrev = (e) => {
        e.stopPropagation();
        if (canGoPrev) onNavigate(selectedId - 1);
    };

    const handleNext = (e) => {
        e.stopPropagation();
        if (canGoNext) onNavigate(selectedId + 1);
    };
    return (
        <AnimatePresence>
            {selectedId !== null && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-none">
                        <motion.div
                            layoutId={`card-${selectedId}`}
                            className="w-full max-w-6xl aspect-[16/9] bg-void-surface rounded-3xl border border-white/10 overflow-hidden pointer-events-auto flex flex-col relative shadow-2xl shadow-black"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full bg-black/20 hover:bg-white/10 text-white/50 hover:text-white transition-colors z-20"
                            >
                                <X size={20} />
                            </button>

                            {/* Navigation Arrows */}
                            <button
                                onClick={handlePrev}
                                disabled={!canGoPrev}
                                className={`absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full glass-panel z-20 transition-all ${canGoPrev
                                    ? 'hover:bg-white/20 text-white hover:scale-110'
                                    : 'opacity-30 cursor-not-allowed text-white/30'
                                    }`}
                                title="Previous"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={handleNext}
                                disabled={!canGoNext}
                                className={`absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full glass-panel z-20 transition-all ${canGoNext
                                    ? 'hover:bg-white/20 text-white hover:scale-110'
                                    : 'opacity-30 cursor-not-allowed text-white/30'
                                    }`}
                                title="Next"
                            >
                                <ChevronRight size={24} />
                            </button>

                            {/* Canvas Area (The Stage) */}
                            <div className="flex-1 flex items-center justify-center bg-[#0A0A0A] relative overflow-hidden">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent opacity-20 pointer-events-none" />

                                <div className="relative z-10 w-full h-full flex items-center justify-center">
                                    {/* Component Renderer */}
                                    {selectedId === 0 ? (
                                        <PixelPerfectWidget />
                                    ) : selectedId === 1 ? (
                                        <DynamicIslandContainer />
                                    ) : selectedId === 2 ? (
                                        <MorphingReceiptButton />
                                    ) : selectedId === 3 ? (
                                        <SkillDeck />
                                    ) : selectedId === 4 ? (
                                        <MagneticDock />
                                    ) : selectedId === 5 ? (
                                        <LiquidToggle />
                                    ) : selectedId === 6 ? (
                                        <MentionAutocomplete />
                                    ) : selectedId === 7 ? (
                                        <ChatBubbles />
                                    ) : selectedId === 8 ? (
                                        <RadialMenu />
                                    ) : selectedId === 9 ? (
                                        <AgentFeedback />
                                    ) : selectedId === 10 ? (
                                        <AgentTimeline />
                                    ) : selectedId === 11 ? (
                                        <AgentTransparency />
                                    ) : selectedId === 12 ? (
                                        <GhostwriterAgent />
                                    ) : selectedId === 13 ? (
                                        <MorphingOmniSearch />
                                    ) : selectedId === 14 ? (
                                        <AiDesignReviewer />
                                    ) : selectedId === 15 ? (
                                        <AgentPersonaDeck />
                                    ) : selectedId === 16 ? (
                                        <SentientCore />
                                    ) : (
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-32 h-32 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                                <span className="text-white/20">Preview</span>
                                            </div>
                                            <p className="text-white/40 font-mono text-sm">Interaction #{selectedId}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Controls Toolbar - Hidden for now
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1.5 rounded-full glass-panel z-20">
                                <button className="p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors" title="Reload">
                                    <RefreshCw size={18} />
                                </button>
                                <div className="w-[1px] h-4 bg-white/10 mx-1" />
                                <button className="p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors" title="View Code">
                                    <Code size={18} />
                                </button>
                                <button className="p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors" title="Copy">
                                    <Copy size={18} />
                                </button>
                            </div>
                            */}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};
export default StageModal;
