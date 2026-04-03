import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-bl from-brand-neon/10 to-transparent -z-10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-dark/5 text-brand-dark text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-neon"></span>
            </span>
            Now accepting new projects for 2024
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-brand-dark leading-[1.1] mb-6 tracking-tight">
            We Build <span className="text-gradient">Powerful</span> Websites & Digital Solutions
          </h1>
          
          <p className="text-xl text-brand-dark/60 mb-10 max-w-lg leading-relaxed">
            Building digital experiences for growth and innovation. We help brands stand out in the digital landscape with cutting-edge technology.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-brand-dark text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-blue transition-all shadow-xl shadow-brand-dark/20 group"
            >
              Get Started
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 rounded-full font-bold flex items-center gap-2 border-2 border-brand-dark/10 hover:bg-brand-dark/5 transition-all"
            >
              <Play size={18} fill="currentColor" />
              View Our Work
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?u=${i}`}
                  alt="Client"
                  className="w-10 h-10 rounded-full border-2 border-white"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="text-sm">
              <p className="font-bold text-brand-dark">50+ Projects Delivered</p>
              <p className="text-brand-dark/50">Trusted by businesses worldwide</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-brand-dark/20">
            <img
              src="https://picsum.photos/seed/tech/1200/1000"
              alt="Tech Illustration"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-neon/20 rounded-full flex items-center justify-center">
                <Zap className="text-brand-neon" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Performance</p>
                <p className="text-lg font-bold">99.9%</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-accent/20 rounded-full flex items-center justify-center">
                <Shield className="text-brand-accent" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Security</p>
                <p className="text-lg font-bold">Enterprise</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { Zap, Shield } from 'lucide-react';
