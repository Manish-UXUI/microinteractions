import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Heart, X, Star, RotateCcw } from 'lucide-react';

const CARDS = [
    { id: 1, name: 'Aurora', role: 'Designer', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Marcus', role: 'Developer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Sofia', role: 'Artist', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'James', role: 'Engineer', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop' },
];

function Card({ card, onSwipe, isTop }) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-25, 25]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5]);

    // Indicator overlays
    const likeOpacity = useTransform(x, [0, 100], [0, 1]);
    const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

    const handleDragEnd = (_, info) => {
        if (Math.abs(info.offset.x) > 100) {
            onSwipe(info.offset.x > 0 ? 'right' : 'left');
        }
    };

    return (
        <motion.div
            className="absolute w-72 h-96 rounded-3xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing"
            style={{ x, rotate, opacity }}
            drag={isTop ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{
                x: x.get() > 0 ? 300 : -300,
                opacity: 0,
                transition: { duration: 0.3 }
            }}
        >
            {/* Image */}
            <img src={card.img} alt={card.name} className="absolute inset-0 w-full h-full object-cover" />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Like Indicator */}
            <motion.div
                className="absolute top-8 left-8 px-4 py-2 border-4 border-green-500 text-green-500 font-bold text-2xl rounded-lg rotate-[-20deg]"
                style={{ opacity: likeOpacity }}
            >
                LIKE
            </motion.div>

            {/* Nope Indicator */}
            <motion.div
                className="absolute top-8 right-8 px-4 py-2 border-4 border-red-500 text-red-500 font-bold text-2xl rounded-lg rotate-[20deg]"
                style={{ opacity: nopeOpacity }}
            >
                NOPE
            </motion.div>

            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white">{card.name}</h3>
                <p className="text-white/60">{card.role}</p>
            </div>
        </motion.div>
    );
}

export default function SwipeCards() {
    const [cards, setCards] = useState(CARDS);
    const [lastAction, setLastAction] = useState(null);

    const handleSwipe = (direction) => {
        setLastAction(direction);
        setCards(prev => prev.slice(1));
    };

    const reset = () => {
        setCards(CARDS);
        setLastAction(null);
    };

    return (
        <div className="relative w-full h-full bg-black flex flex-col items-center justify-center font-sans text-white overflow-hidden">

            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 to-transparent" />

            {/* Card Stack */}
            <div className="relative w-72 h-96 mb-8">
                <AnimatePresence>
                    {cards.slice(0, 3).map((card, index) => (
                        <Card
                            key={card.id}
                            card={card}
                            onSwipe={handleSwipe}
                            isTop={index === 0}
                        />
                    )).reverse()}
                </AnimatePresence>

                {cards.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center"
                    >
                        <p className="text-white/40 mb-4">No more cards!</p>
                        <button
                            onClick={reset}
                            className="flex items-center gap-2 px-6 py-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                        >
                            <RotateCcw size={16} />
                            <span>Reset</span>
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Action Buttons */}
            {cards.length > 0 && (
                <div className="flex items-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleSwipe('left')}
                        className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-colors"
                    >
                        <X size={24} />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleSwipe('right')}
                        className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-green-400 hover:bg-green-500/20 hover:border-green-500/50 transition-colors"
                    >
                        <Heart size={28} />
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500/20 hover:border-amber-500/50 transition-colors"
                    >
                        <Star size={24} />
                    </motion.button>
                </div>
            )}
        </div>
    );
}
