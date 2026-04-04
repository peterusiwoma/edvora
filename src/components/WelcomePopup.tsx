import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WelcomePopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('hasSeenWelcomePopup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('hasSeenWelcomePopup', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
          />

          {/* Popup Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="relative w-full max-w-lg bg-white dark:bg-dark-card rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/10"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 w-10 h-10 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center text-brand-dark dark:text-white hover:bg-brand-neon hover:text-brand-dark transition-all z-10"
            >
              <X size={20} />
            </button>

            {/* Content */}
            <div className="p-10 text-center">
              <div className="w-20 h-20 bg-brand-neon/10 text-brand-neon rounded-3xl flex items-center justify-center mx-auto mb-8 animate-bounce">
                <Gift size={40} />
              </div>
              
              <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-4">
                🎉 Welcome to EDVORA!
              </h2>
              <p className="text-lg text-brand-dark/60 dark:text-white/60 mb-10 leading-relaxed">
                Get a <span className="text-brand-neon font-bold">free consultation</span> for your next website project. Let's build something extraordinary together.
              </p>

              <div className="flex flex-col gap-4">
                <Link
                  to="/contact"
                  onClick={handleClose}
                  className="w-full bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-blue dark:hover:bg-brand-neon transition-all shadow-xl shadow-brand-dark/20"
                >
                  Get Started <ArrowRight size={20} />
                </Link>
                <a
                  href="https://wa.me/2349137772630"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="w-full border-2 border-gray-100 dark:border-white/10 text-brand-dark dark:text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                >
                  Chat on WhatsApp <MessageCircle size={20} />
                </a>
              </div>
            </div>

            {/* Bottom Accent */}
            <div className="h-2 bg-linear-to-r from-brand-blue via-brand-neon to-brand-accent" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
