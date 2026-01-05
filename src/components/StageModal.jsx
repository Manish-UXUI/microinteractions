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
import AiChatInput from './AiChatInput';

// Item titles for the header
const ITEM_TITLES = [
    'Pixel Perfect Widget',
    'Dynamic Island',
    'Morphing Receipt',
    'Skill Deck',
    'Magnetic Dock',
    'Liquid Toggle',
    '@Mention',
    'Chat Bubbles',
    'Radial Menu',
    'Agent Feedback',
    'Agent Timeline',
    'Agent Transparency',
    'Ghostwriter Agent',
    'Morphing Omni-Search',
    'AI Design Reviewer',
    'Persona Deck',
    'AI Chat Input'
];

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

    const currentTitle = selectedId !== null ? ITEM_TITLES[selectedId] || `Item ${selectedId + 1}` : '';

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

                    {/* Full Screen Container - Flex layout for navigation outside modal */}
                    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none">

                        {/* Desktop Side Navigation - Outside Modal */}
                        <div className="hidden sm:flex absolute inset-y-0 left-0 right-0 items-center justify-between px-2 md:px-4 pointer-events-none z-50">
                            <button
                                onClick={handlePrev}
                                disabled={!canGoPrev}
                                className={`p-3 md:p-4 rounded-full glass-panel transition-all pointer-events-auto ${canGoPrev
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
                                className={`p-3 md:p-4 rounded-full glass-panel transition-all pointer-events-auto ${canGoNext
                                    ? 'hover:bg-white/20 text-white hover:scale-110'
                                    : 'opacity-30 cursor-not-allowed text-white/30'
                                    }`}
                                title="Next"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <motion.div
                            layoutId={`card-${selectedId}`}
                            className="w-full h-full sm:w-[calc(100%-120px)] md:w-[calc(100%-160px)] sm:h-auto sm:max-w-5xl sm:aspect-[16/9] bg-void-surface sm:rounded-3xl border-0 sm:border border-white/10 overflow-hidden pointer-events-auto flex flex-col relative shadow-2xl shadow-black"
                        >
                            {/* Header Bar - Title + Close + CTAs slot */}
                            <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-black/40 border-b border-white/10 shrink-0">
                                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                                    <span className="text-white/40 text-xs font-mono shrink-0">{String(selectedId + 1).padStart(2, '0')}</span>
                                    <h2 className="text-white font-medium text-sm sm:text-base truncate">{currentTitle}</h2>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors shrink-0 ml-2"
                                >
                                    <X size={18} />
                                </button>
                            </div>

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
                                        <AiChatInput onSendMessage={(data) => console.log('Message sent:', data)} />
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
                        </motion.div>

                        {/* Mobile Bottom Navigation - Outside Modal */}
                        <div className="flex sm:hidden items-center justify-center gap-4 py-4 pointer-events-auto safe-bottom">
                            <button
                                onClick={handlePrev}
                                disabled={!canGoPrev}
                                className={`p-4 rounded-full glass-panel transition-all ${canGoPrev
                                    ? 'active:bg-white/20 text-white'
                                    : 'opacity-30 text-white/30'
                                    }`}
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <span className="text-white/40 text-sm font-mono min-w-[60px] text-center">{selectedId + 1} / {totalItems}</span>
                            <button
                                onClick={handleNext}
                                disabled={!canGoNext}
                                className={`p-4 rounded-full glass-panel transition-all ${canGoNext
                                    ? 'active:bg-white/20 text-white'
                                    : 'opacity-30 text-white/30'
                                    }`}
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};
export default StageModal;
