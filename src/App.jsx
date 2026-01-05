import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Grid from './components/Grid';
import StageModal from './components/StageModal';
import CategoryFilter from './components/CategoryFilter';

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-void-surface min-h-screen relative overflow-hidden text-white selection:bg-white/20 font-sans">

      {/* Header with Logo */}
      {/* <Header /> */}

      {/* Main Content with Push-back effect */}
      <motion.main
        animate={{
          scale: selectedId !== null ? 0.96 : 1,
          filter: selectedId !== null ? "blur(8px) brightness(0.6)" : "blur(0px) brightness(1)",
          borderRadius: selectedId !== null ? "24px" : "0px",
          overflow: selectedId !== null ? "hidden" : "visible",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="origin-top bg-void-surface min-h-screen"
      >
        <Hero />
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <Grid onSelect={setSelectedId} activeCategory={activeCategory} />
      </motion.main>

      <StageModal
        selectedId={selectedId}
        onClose={() => setSelectedId(null)}
        onNavigate={setSelectedId}
      />

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-white text-black shadow-lg shadow-white/10 flex items-center justify-center hover:bg-white/90 transition-colors"
          >
            <ArrowUp size={24} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
