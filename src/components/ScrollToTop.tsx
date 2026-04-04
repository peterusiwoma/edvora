import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-48 right-8 z-[100] w-12 h-12 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
          
          {/* Tooltip */}
          <div className="absolute right-16 bg-white dark:bg-dark-card px-3 py-1 rounded-lg shadow-xl border border-gray-100 dark:border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <p className="text-xs font-bold text-brand-dark dark:text-white">
              Scroll to top
            </p>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
