import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Home, Search, Heart, User, Settings, X, Camera, Share } from 'lucide-react';

const MENU_ITEMS = [
    { icon: Home, label: 'Home', color: '#3B82F6' },
    { icon: Search, label: 'Search', color: '#8B5CF6' },
    { icon: Camera, label: 'Camera', color: '#EC4899' },
    { icon: Heart, label: 'Favorites', color: '#EF4444' },
    { icon: Share, label: 'Share', color: '#10B981' },
    { icon: Settings, label: 'Settings', color: '#6B7280' },
];

const SPRING = { type: 'spring', stiffness: 400, damping: 25 };

export default function RadialMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const handleItemClick = (item) => {
        setSelectedItem(item);
        setIsOpen(false);
    };

    return (
        <div className="relative w-full h-full bg-black flex flex-col items-center justify-center font-sans text-white overflow-hidden">

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '32px 32px' }}
            />

            {/* Selection Feedback */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        key={selectedItem.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute top-1/4 flex flex-col items-center gap-3"
                    >
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center"
                            style={{ backgroundColor: `${selectedItem.color}20` }}
                        >
                            <selectedItem.icon size={32} style={{ color: selectedItem.color }} />
                        </div>
                        <p className="text-lg font-medium">{selectedItem.label}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10"
                    />
                )}
            </AnimatePresence>

            {/* Menu Items (Radial Layout) */}
            <div className="relative z-20">
                <AnimatePresence>
                    {isOpen && MENU_ITEMS.map((item, index) => {
                        const Icon = item.icon;
                        const angle = (index * 60 - 90) * (Math.PI / 180); // Start from top, 60° apart
                        const radius = 120;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        return (
                            <motion.button
                                key={item.label}
                                initial={{ scale: 0, x: 0, y: 0 }}
                                animate={{ scale: 1, x, y }}
                                exit={{ scale: 0, x: 0, y: 0 }}
                                transition={{ ...SPRING, delay: index * 0.05 }}
                                onClick={() => handleItemClick(item)}
                                className="absolute w-14 h-14 -ml-7 -mt-7 rounded-full flex items-center justify-center border border-white/10 hover:scale-110 transition-transform"
                                style={{
                                    backgroundColor: `${item.color}20`,
                                }}
                                whileHover={{ backgroundColor: `${item.color}40` }}
                            >
                                <Icon size={22} style={{ color: item.color }} />
                            </motion.button>
                        );
                    })}
                </AnimatePresence>

                {/* Center Button */}
                <motion.button
                    onClick={() => setIsOpen(!isOpen)}
                    className="relative w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl z-30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={SPRING}
                >
                    {isOpen ? <X size={28} /> : <Plus size={28} />}
                </motion.button>
            </div>

            {/* Hint Text */}
            <p className="absolute bottom-16 text-white/30 text-sm font-mono uppercase tracking-widest">
                {isOpen ? 'Select an option' : 'Tap to open menu'}
            </p>
        </div>
    );
}
