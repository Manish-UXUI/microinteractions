import React from 'react';
import { Github } from 'lucide-react';

const Header = () => {
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30">
            <nav className="glass-panel rounded-full px-6 py-3 flex items-center gap-8 shadow-2xl shadow-black/50">
                <div className="font-bold text-white tracking-tight">Logo</div>
                <div className="h-4 w-[1px] bg-white/10" />
                <div className="flex items-center gap-4 text-sm text-white/60 font-medium">
                    <button className="text-white hover:text-white transition-colors">All</button>
                    <button className="hover:text-white transition-colors">Nav</button>
                    <button className="hover:text-white transition-colors">Buttons</button>
                </div>
                <div className="h-4 w-[1px] bg-white/10" />
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                    <Github size={20} />
                </a>
            </nav>
        </div>
    );
};
export default Header;
