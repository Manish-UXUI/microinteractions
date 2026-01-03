import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Grid from './components/Grid';
import StageModal from './components/StageModal';
import CategoryFilter from './components/CategoryFilter';

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="bg-void-surface min-h-screen relative overflow-hidden text-white selection:bg-white/20 font-sans">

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

      {/* <Header /> */}
      <StageModal
        selectedId={selectedId}
        onClose={() => setSelectedId(null)}
        onNavigate={setSelectedId}
      />
    </div>
  );
}

export default App;
