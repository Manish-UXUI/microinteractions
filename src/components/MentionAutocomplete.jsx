import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User } from 'lucide-react';

// --- CONFIG ---
const USERS = [
    { id: 'agent', name: 'Code Agent', type: 'agent', avatar: null, color: '#ef4444' },
    { id: 'collin', name: 'Collin', type: 'user', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { id: 'connie', name: 'Connie', type: 'user', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { id: 'david', name: 'David', type: 'user', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' },
    { id: 'design_agent', name: 'Design Agent', type: 'agent', avatar: null, color: '#8b5cf6' },
    { id: 'emma', name: 'Emma', type: 'user', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
];

const SPRING = { type: 'spring', stiffness: 400, damping: 25 };

export default function MentionAutocomplete() {
    const [inputValue, setInputValue] = useState('Can you spec out this issue ');
    const [mentionQuery, setMentionQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [mentions, setMentions] = useState([]); // Array of inserted mentions
    const inputRef = useRef(null);
    const [cursorPosition, setCursorPosition] = useState(null);

    // Filter users based on query
    const filteredUsers = USERS.filter(user =>
        user.name.toLowerCase().includes(mentionQuery.toLowerCase())
    );

    // Detect @ trigger
    const handleInputChange = (e) => {
        const value = e.target.value;
        const cursorPos = e.target.selectionStart;
        setInputValue(value);

        // Find the @ symbol before cursor
        const textBeforeCursor = value.slice(0, cursorPos);
        const lastAtIndex = textBeforeCursor.lastIndexOf('@');

        if (lastAtIndex !== -1) {
            const textAfterAt = textBeforeCursor.slice(lastAtIndex + 1);
            // Check if there's a space after @ (which would close the mention)
            if (!textAfterAt.includes(' ')) {
                setMentionQuery(textAfterAt);
                setIsOpen(true);
                setSelectedIndex(0);
                setCursorPosition(lastAtIndex);
                return;
            }
        }

        setIsOpen(false);
        setMentionQuery('');
    };

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev < filteredUsers.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev > 0 ? prev - 1 : filteredUsers.length - 1
                );
                break;
            case 'Enter':
            case 'Tab':
                e.preventDefault();
                if (filteredUsers[selectedIndex]) {
                    selectUser(filteredUsers[selectedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                break;
        }
    };

    // Insert mention
    const selectUser = (user) => {
        if (cursorPosition === null) return;

        const before = inputValue.slice(0, cursorPosition);
        const after = inputValue.slice(cursorPosition + mentionQuery.length + 1);

        // Add mention marker
        const newValue = `${before}@${user.name} ${after}`;
        setInputValue(newValue);
        setMentions([...mentions, user]);
        setIsOpen(false);
        setMentionQuery('');

        // Focus back to input
        inputRef.current?.focus();
    };

    return (
        <div className="relative w-full h-full bg-[#0a0a0a] flex flex-col items-center justify-center font-sans text-white overflow-hidden p-8">

            {/* Background Gradient */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-500/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Container */}
            <div className="relative w-full max-w-xl z-10">

                {/* The Input Field */}
                <div className="relative">
                    <motion.div
                        layout
                        className="relative bg-[#111] border border-white/10 rounded-2xl p-4 shadow-2xl"
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                            placeholder="Type @ to mention someone..."
                            className="w-full bg-transparent text-white text-lg outline-none placeholder-white/30"
                            autoFocus
                        />

                        {/* Mention Highlight Indicator */}
                        {isOpen && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute bottom-2 right-4 text-xs text-violet-400 font-mono"
                            >
                                @{mentionQuery}
                            </motion.span>
                        )}
                    </motion.div>

                    {/* Autocomplete Dropdown */}
                    <AnimatePresence>
                        {isOpen && filteredUsers.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={SPRING}
                                className="absolute top-full mt-2 right-0 w-64 bg-[#151515] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50"
                            >
                                {/* Header */}
                                <div className="px-4 py-2 border-b border-white/5">
                                    <span className="text-xs text-white/40 uppercase tracking-wider">Users</span>
                                </div>

                                {/* Results List */}
                                <div className="py-1">
                                    {filteredUsers.map((user, index) => (
                                        <motion.button
                                            key={user.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.03 }}
                                            onClick={() => selectUser(user)}
                                            onMouseEnter={() => setSelectedIndex(index)}
                                            className={`
                        w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors
                        ${selectedIndex === index ? 'bg-white/5' : 'hover:bg-white/5'}
                      `}
                                        >
                                            {/* Avatar */}
                                            <div
                                                className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0"
                                                style={{
                                                    backgroundColor: user.type === 'agent' ? `${user.color}20` : 'transparent',
                                                    border: user.type === 'agent' ? `1px solid ${user.color}40` : 'none'
                                                }}
                                            >
                                                {user.type === 'agent' ? (
                                                    <Bot size={16} style={{ color: user.color }} />
                                                ) : (
                                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                                )}
                                            </div>

                                            {/* Name + Badge */}
                                            <div className="flex items-center gap-2 flex-1">
                                                <span className="text-sm font-medium text-white">{user.name}</span>
                                                {user.type === 'agent' && (
                                                    <span className="px-1.5 py-0.5 text-[10px] bg-white/10 rounded text-white/50 uppercase tracking-wide">
                                                        Agent
                                                    </span>
                                                )}
                                            </div>

                                            {/* Selection Indicator */}
                                            {selectedIndex === index && (
                                                <motion.div
                                                    layoutId="selection"
                                                    className="w-1.5 h-1.5 rounded-full bg-violet-500"
                                                />
                                            )}
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Helper Text */}
                <p className="mt-6 text-center text-white/30 text-xs font-mono uppercase tracking-widest">
                    Type <span className="text-violet-400">@</span> to mention • <span className="text-white/50">↑↓</span> to navigate • <span className="text-white/50">Enter</span> to select
                </p>

                {/* Inserted Mentions Display */}
                {mentions.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8 flex flex-wrap gap-2 justify-center"
                    >
                        {mentions.map((user, i) => (
                            <motion.div
                                key={`${user.id}-${i}`}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30"
                            >
                                {user.type === 'agent' ? (
                                    <Bot size={14} style={{ color: user.color }} />
                                ) : (
                                    <img src={user.avatar} alt="" className="w-4 h-4 rounded-full" />
                                )}
                                <span className="text-sm text-violet-300">{user.name}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
