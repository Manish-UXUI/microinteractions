import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MESSAGES = [
    { id: 1, sender: 'other', text: 'Hey! How are you?', time: '10:42 AM' },
    { id: 2, sender: 'me', text: 'I\'m great! Just working on some animations 🎨', time: '10:43 AM' },
    { id: 3, sender: 'other', text: 'Nice! Can you show me what you\'ve built?', time: '10:44 AM' },
];

const SPRING = { type: 'spring', stiffness: 500, damping: 30 };

function TypingIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="flex items-end gap-2 mb-4"
        >
            <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0" />
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-white/10 flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-white/60"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: 'easeInOut'
                        }}
                    />
                ))}
            </div>
        </motion.div>
    );
}

function Message({ message, index }) {
    const isMe = message.sender === 'me';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...SPRING, delay: index * 0.1 }}
            className={`flex items-end gap-2 mb-4 ${isMe ? 'flex-row-reverse' : ''}`}
        >
            {!isMe && <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0" />}

            <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`
          px-4 py-3 rounded-2xl 
          ${isMe
                        ? 'bg-white text-black rounded-br-md'
                        : 'bg-white/10 text-white rounded-bl-md'
                    }
        `}>
                    <p className="text-sm">{message.text}</p>
                </div>
                <p className={`text-[10px] text-white/30 mt-1 ${isMe ? 'text-right' : ''}`}>
                    {message.time}
                </p>
            </div>
        </motion.div>
    );
}

export default function ChatBubbles() {
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        if (messageIndex >= MESSAGES.length) return;

        const message = MESSAGES[messageIndex];

        if (message.sender === 'other') {
            // Show typing indicator first
            setIsTyping(true);
            const typingTimer = setTimeout(() => {
                setIsTyping(false);
                setMessages(prev => [...prev, message]);
                setMessageIndex(prev => prev + 1);
            }, 1500);
            return () => clearTimeout(typingTimer);
        } else {
            // "Me" messages appear after a delay
            const timer = setTimeout(() => {
                setMessages(prev => [...prev, message]);
                setMessageIndex(prev => prev + 1);
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [messageIndex]);

    const replay = () => {
        setMessages([]);
        setMessageIndex(0);
        setIsTyping(false);
    };

    return (
        <div className="relative w-full h-full bg-black flex flex-col font-sans text-white overflow-hidden">

            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10" />
                <div>
                    <p className="font-medium">Design Team</p>
                    <p className="text-xs text-white/40">
                        {isTyping ? 'typing...' : 'online'}
                    </p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6">
                <AnimatePresence mode="popLayout">
                    {messages.map((msg, i) => (
                        <Message key={msg.id} message={msg} index={i} />
                    ))}
                </AnimatePresence>

                <AnimatePresence>
                    {isTyping && <TypingIndicator />}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                    <div className="flex-1 h-12 rounded-full bg-white/5 border border-white/10 px-4 flex items-center">
                        <span className="text-white/30 text-sm">Type a message...</span>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={replay}
                        className="h-12 px-6 rounded-full bg-white text-black font-medium text-sm"
                    >
                        Replay
                    </motion.button>
                </div>
            </div>
        </div>
    );
}
