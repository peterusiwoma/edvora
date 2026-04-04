import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What services does EDVORA offer?",
    answer: "We specialize in custom Website Development, School Portal Development, Portfolio Websites, Business Websites, and comprehensive Digital Solutions tailored for growth."
  },
  {
    question: "How long does it take to build a website?",
    answer: "The timeline depends on the project complexity. A standard business website typically takes 2-4 weeks, while complex portals may take 6-12 weeks. We provide detailed timelines during the proposal stage."
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer: "Yes! We offer maintenance and optimization packages to ensure your digital assets remain secure, up-to-date, and performing at their best as your business grows."
  },
  {
    question: "Can you help with SEO and digital marketing?",
    answer: "Absolutely. All our websites are built with SEO best practices. We also offer advanced SEO strategies and digital marketing consultation to help you reach your target audience."
  },
  {
    question: "How do I get started with my project?",
    answer: "You can start by using our Smart Pricing Calculator for an estimate, or book a free consultation directly through our Appointment Booking system. You can also reach out via WhatsApp or our contact form."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-white dark:bg-dark-bg">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-neon/10 text-brand-neon text-xs font-bold mb-6 uppercase tracking-widest">
            Got Questions?
          </div>
          <h2 className="text-4xl font-bold text-brand-dark dark:text-white mb-4 flex items-center justify-center gap-3">
            <HelpCircle className="text-brand-neon" /> Frequently Asked Questions
          </h2>
          <p className="text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto">
            Everything you need to know about our process and services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-100 dark:border-white/10 rounded-3xl overflow-hidden bg-gray-50 dark:bg-white/5"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              >
                <span className="text-lg font-bold text-brand-dark dark:text-white">
                  {faq.question}
                </span>
                <div className="w-8 h-8 rounded-full bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark flex items-center justify-center shrink-0">
                  {activeIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-brand-dark/60 dark:text-white/60 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
