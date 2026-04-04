import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppIcon() {
  return (
    <motion.a
      href="https://wa.me/2349137772630"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-28 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center group"
      title="Chat with us"
    >
      <MessageCircle size={32} />
      
      {/* Tooltip */}
      <div className="absolute right-20 bg-white dark:bg-dark-card px-4 py-2 rounded-xl shadow-xl border border-gray-100 dark:border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <p className="text-sm font-bold text-brand-dark dark:text-white">
          Chat with us on WhatsApp
        </p>
      </div>
    </motion.a>
  );
}
