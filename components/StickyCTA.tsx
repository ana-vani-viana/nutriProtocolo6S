import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToOffer = () => {
    const element = document.getElementById('offer');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 w-full z-50 p-4 bg-white/90 backdrop-blur-md border-t shadow-[0_-5px_15px_rgba(0,0,0,0.1)] md:hidden"
        >
          <button
            onClick={scrollToOffer}
            className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg active:scale-95 transition-transform"
          >
            Quero começar agora!
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyCTA;