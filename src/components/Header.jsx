import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Github, FileText, Twitter } from 'lucide-react';
import muxaiLogo from '../assets/muxaifull.svg';

const Header = () => {
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-6 left-0 right-0 z-50 pointer-events-none flex justify-center"
        >
            <div className="w-full max-w-5xl px-4 pointer-events-none">
                <div className="liquid-glass rounded-2xl sm:rounded-full px-4 sm:px-6 py-3 flex items-center justify-between pointer-events-auto">
                    {/* Logo - Left */}
                    <a
                        href="/"
                        className="flex items-center hover:opacity-70 transition-opacity"
                    >
                        <img
                            src={muxaiLogo}
                            alt="muxai"
                            className="h-5 w-auto sm:h-4"
                        />
                    </a>

                    {/* Socials - Right */}
                    <div className="flex items-center gap-5 sm:gap-6">
                        <SocialLink href="#" icon={<Instagram size={18} />} label="Instagram" />
                        <SocialLink href="#" icon={<Twitter size={18} />} label="X" />
                        <SocialLink href="#" icon={<Github size={18} />} label="GitHub" />
                        <SocialLink href="#" icon={<FileText size={18} />} label="Resume" />
                    </div>
                </div>
            </div>
        </motion.header>
    );
};

const SocialLink = ({ href, icon, label }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/40 hover:text-white transition-all transform hover:scale-110 active:scale-95"
        title={label}
    >
        {icon}
    </a>
)

export default Header;
