import React, { useState, useEffect } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import InteractionCard from './InteractionCard';

const interactions = [
    {
        id: 0,
        title: 'Pixel Perfect Widget',
        type: 'INTERACTION',
        thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 1,
        title: 'Dynamic Island',
        type: 'INTERACTION',
        thumbnail: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 2,
        title: 'Morphing Receipt',
        type: 'INTERACTION',
        thumbnail: '/thumbnails/morphing_receipt.png'
    },
    {
        id: 3,
        title: 'Skill Deck',
        type: 'AGENT',
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 4,
        title: 'Magnetic Dock',
        type: 'INTERACTION',
        thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 5,
        title: 'Liquid Toggle',
        type: 'INTERACTION',
        thumbnail: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 6,
        title: '@Mention',
        type: 'CHAT',
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 7,
        title: 'Chat Bubbles',
        type: 'CHAT',
        thumbnail: '/thumbnails/chat_bubbles.png'
    },
    {
        id: 8,
        title: 'Radial Menu',
        type: 'INTERACTION',
        thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 9,
        title: 'Agent Feedback',
        type: 'AGENT',
        thumbnail: 'https://images.unsplash.com/photo-1676299081847-824916de030a?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 10,
        title: 'Agent Timeline',
        type: 'AGENT',
        thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 11,
        title: 'Agent Transparency',
        type: 'AGENT',
        thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 12,
        title: 'Ghostwriter Agent',
        type: 'AGENT',
        thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1920&auto=format&fit=crop'
    },
    {
        id: 13,
        title: 'Morphing Omni-Search',
        type: 'INTERACTION',
        thumbnail: '/thumbnails/morphing_omni_search.png'
    },
    {
        id: 14,
        title: 'AI Design Reviewer',
        type: 'AGENT',
        thumbnail: '/thumbnails/ai_design_reviewer.png'
    },
    {
        id: 15,
        title: 'Persona Deck',
        type: 'AGENT',
        thumbnail: '/thumbnails/persona_deck.png'
    },
    {
        id: 16,
        title: 'AI Chat Input',
        type: 'CHAT',
        thumbnail: 'https://images.unsplash.com/photo-1676299081847-824916de030a?q=80&w=1920&auto=format&fit=crop'
    },
];

const Grid = ({ onSelect, activeCategory }) => {
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsInitialLoad(false);
        }, 3200);
        return () => clearTimeout(timer);
    }, []);

    const filteredInteractions = activeCategory === 'all'
        ? interactions
        : interactions.filter(item => item.type === activeCategory);

    return (
        <section className="px-4 sm:px-6 md:px-16 pt-2 sm:pt-4 pb-24 sm:pb-48 max-w-[1800px] mx-auto">
            <LayoutGroup>
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-10"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredInteractions.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        type: 'spring',
                                        stiffness: 200,
                                        damping: 20,
                                        delay: isInitialLoad ? 2.8 + (index * 0.05) : 0
                                    }
                                }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                            >
                                <InteractionCard
                                    id={item.id}
                                    title={item.title}
                                    type={item.type}
                                    thumbnail={item.thumbnail}
                                    onClick={onSelect}
                                >
                                    {/* Mini-previews for each card */}
                                    {item.id === 0 && (
                                        <div className="flex items-center bg-black/80 backdrop-blur-md rounded-full shadow-2xl h-10 px-2 border border-white/10">
                                            <div className="w-6 h-6 rounded-full bg-white/20 overflow-hidden border border-white/20">
                                                <img
                                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
                                                    alt="avatar"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="ml-2 mr-4 flex flex-col">
                                                <span className="text-[8px] uppercase text-white/50 font-bold tracking-wider leading-none mb-0.5">Project</span>
                                                <span className="text-xs font-medium text-white leading-none">Wired</span>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 1 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="w-24 h-6 bg-black rounded-full border border-white/20 flex items-center justify-center shadow-lg">
                                                <div className="flex gap-1.5">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                                    <div className="w-1 h-1 rounded-full bg-white/20" />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 2 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="px-6 py-2 bg-white text-black rounded-full font-bold text-xs shadow-lg">
                                                Pay $24.00
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 3 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-black/80 border border-white/10">
                                                <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white/40 text-[10px]">+</div>
                                                <span className="text-[10px] text-white/30">Message Agent...</span>
                                                <div className="w-4 h-4 rounded-full bg-white/10" />
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 3 && (
                                        <div className="flex flex-col items-center justify-center gap-2 h-full">
                                            <div className="flex justify-center items-center -space-x-4">
                                                <div className="w-10 h-14 rounded-lg bg-blue-500/20 border border-blue-500/30 transform -rotate-12 origin-bottom-right" />
                                                <div className="w-10 h-14 rounded-lg bg-amber-500/20 border border-amber-500/30 transform -rotate-6 z-10" />
                                                <div className="w-10 h-14 rounded-lg bg-emerald-500/20 border border-emerald-500/30 transform rotate-6 origin-bottom-left" />
                                            </div>
                                            <div className="w-20 h-4 rounded-full bg-white/10 border border-white/5 flex items-center px-2 shadow-lg backdrop-blur-md">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 4 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex items-end gap-1 p-2 rounded-xl glass-panel">
                                                {[10, 12, 14, 12, 10].map((h, i) => (
                                                    <div key={i} className="w-6 rounded-lg bg-white/10" style={{ height: h }} />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 5 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="w-16 h-8 rounded-full bg-white/10 p-1 flex items-center">
                                                <div className="w-6 h-6 rounded-full bg-white/60" />
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 6 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col gap-2">
                                                <div className="flex items-center gap-1 px-3 py-2 rounded-lg bg-black/60 border border-white/10">
                                                    <span className="text-[10px] text-white/50">issue </span>
                                                    <span className="text-[10px] text-violet-400 bg-violet-500/20 px-1 rounded">@co</span>
                                                </div>
                                                <div className="w-20 h-6 rounded-lg bg-black/40 border border-white/5" />
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 7 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col gap-1">
                                                <div className="px-3 py-1.5 bg-white/10 rounded-full rounded-bl-md text-[8px] text-white/60">Hello!</div>
                                                <div className="self-end flex gap-0.5 px-2 py-1 bg-white/10 rounded-full rounded-br-md">
                                                    <div className="w-1 h-1 rounded-full bg-white/40" />
                                                    <div className="w-1 h-1 rounded-full bg-white/40" />
                                                    <div className="w-1 h-1 rounded-full bg-white/40" />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 8 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="relative w-8 h-8">
                                                <div className="absolute inset-0 rounded-full bg-white flex items-center justify-center text-black text-lg font-bold">+</div>
                                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/20" />
                                                <div className="absolute top-0 -right-3 w-2 h-2 rounded-full bg-white/20" />
                                                <div className="absolute top-0 -left-3 w-2 h-2 rounded-full bg-white/20" />
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 9 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col gap-1.5 px-3 py-2 rounded-xl bg-[#1a1a1a] border border-white/10">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500" />
                                                    <span className="text-[8px] text-white/60">Agent</span>
                                                    <span className="text-[8px] text-green-400/60">connected</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="grid grid-cols-3 gap-[2px] w-3 h-3">
                                                        {[...Array(9)].map((_, i) => (
                                                            <div key={i} className="w-[3px] h-[3px] rounded-[1px] bg-white/30" />
                                                        ))}
                                                    </div>
                                                    <span className="text-[8px] text-white/40">Thinking...</span>
                                                    <span className="text-[8px] text-white/20 font-mono">0:05</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 10 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col items-start gap-0">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full border-2 border-yellow-500" />
                                                    <span className="text-[8px] text-white/40">Triage → In Progress</span>
                                                </div>
                                                <div className="w-0.5 h-3 bg-white/10 ml-[5px]" />
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full border-2 border-green-500" />
                                                    <span className="text-[8px] text-white/40">In Review</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 11 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col gap-1.5 px-3 py-2 rounded-lg bg-black/60 border border-white/10">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-3 h-3 rounded bg-violet-500/30 flex items-center justify-center">
                                                        <div className="w-1.5 h-1.5 rounded-sm bg-violet-400" />
                                                    </div>
                                                    <span className="text-[8px] text-violet-400">Viewed file</span>
                                                    <span className="text-[7px] text-white/30">data.ts</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-3 h-3 rounded bg-white/10 flex items-center justify-center">
                                                        <div className="grid grid-cols-2 gap-[1px]">
                                                            <div className="w-[2px] h-[2px] rounded-[0.5px] bg-white/50" />
                                                            <div className="w-[2px] h-[2px] rounded-[0.5px] bg-white/50" />
                                                            <div className="w-[2px] h-[2px] rounded-[0.5px] bg-white/50" />
                                                            <div className="w-[2px] h-[2px] rounded-[0.5px] bg-white/50" />
                                                        </div>
                                                    </div>
                                                    <span className="text-[8px] text-white/50">Thinking...</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 12 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col gap-1 px-3 py-2 rounded-lg bg-[#0F0F0F] border border-white/10 font-mono text-[7px]">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-white/20">4</span>
                                                    <span className="text-red-400 line-through opacity-50">while (n != 1)</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-green-500/50">+</span>
                                                    <span className="text-green-400">while (n {'>'} 1)</span>
                                                    <div className="w-1.5 h-3 bg-green-400 animate-pulse" />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 13 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex items-center gap-3 px-3 py-2 rounded-full bg-black/60 border border-white/10 w-4/5">
                                                <div className="w-3 h-3 rounded-full border-2 border-white/20" />
                                                <div className="w-full h-1 bg-white/10 rounded-full" />
                                                <div className="text-[8px] text-white/20 border border-white/10 px-1 rounded">⌘K</div>
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 14 && (
                                        <div className="flex items-center justify-center h-full relative">
                                            <div className="w-16 h-20 bg-white/10 rounded border border-white/10 relative">
                                                <div className="absolute top-2 left-2 w-8 h-8 rounded-full border border-purple-500 bg-purple-500/20 flex items-center justify-center">
                                                    <span className="text-[8px] text-purple-200">1</span>
                                                </div>
                                                <div className="absolute bottom-4 right-2 w-6 h-6 rounded-full border border-purple-500/50 bg-purple-500/10 flex items-center justify-center">
                                                    <span className="text-[6px] text-purple-200/50">2</span>
                                                </div>
                                            </div>
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-0.5 bg-purple-500/50 blur-md animate-pulse" />
                                        </div>
                                    )}
                                    {item.id === 15 && (
                                        <div className="flex flex-col items-center justify-center gap-2 h-full">
                                            <div className="w-16 h-20 bg-[#222] border-t border-l border-white/20 rounded-lg transform -rotate-12 translate-y-2 shadow-xl" />
                                            <div className="flex gap-1.5 p-1.5 rounded-full bg-white/10 border border-white/5 backdrop-blur-sm">
                                                <div className="w-4 h-4 rounded-full bg-blue-500/50" />
                                                <div className="w-4 h-4 rounded-full bg-white/10" />
                                                <div className="w-4 h-4 rounded-full bg-white/10" />
                                            </div>
                                        </div>
                                    )}
                                    {item.id === 16 && (
                                        <div className="flex items-center justify-center h-full">
                                            <div className="flex flex-col gap-2 w-4/5">
                                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-[#0F0F0F] border border-white/10">
                                                    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white/40 text-[10px]">+</div>
                                                    <div className="flex-1 h-1 bg-white/10 rounded-full" />
                                                    <div className="w-5 h-5 rounded bg-white flex items-center justify-center text-black text-[8px]">↑</div>
                                                </div>
                                                <div className="flex justify-center gap-2">
                                                    <div className="w-6 h-6 rounded bg-white/5 border border-white/10" />
                                                    <div className="w-6 h-6 rounded bg-white/5 border border-white/10" />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </InteractionCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </LayoutGroup >
        </section >
    );
};
export default Grid;
