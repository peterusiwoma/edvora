import React from 'react';
import { motion } from 'motion/react';
import { BRAND } from '../constants';
import { CheckCircle2, Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6 bg-white dark:bg-dark-bg transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-brand-dark dark:text-white mb-8">
              Innovating the <span className="text-gradient">Digital Frontier</span>
            </h1>
            <p className="text-xl text-brand-dark/60 dark:text-white/60 leading-relaxed mb-8">
              At EDVORA, we design and develop high-quality websites that help businesses, schools, and individuals establish a strong digital presence. From custom websites to school portals and portfolios, we deliver solutions that are fast, responsive, and built for growth.
            </p>
            <div className="space-y-4">
              {['Expert Team', 'Result-Driven Approach', 'Cutting-Edge Tech', 'Customer-Centric'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-brand-dark dark:text-white font-medium">
                  <CheckCircle2 className="text-brand-neon" size={20} />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <img
              src="https://picsum.photos/seed/about/800/600"
              alt="Team Work"
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold text-brand-accent dark:text-brand-dark mb-1">5+</p>
              <p className="text-sm text-brand-light/60 dark:text-brand-dark/60 uppercase tracking-widest">Years of Innovation</p>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-gray-50 dark:bg-dark-card p-12 rounded-[2.5rem] border border-gray-100 dark:border-white/10"
          >
            <div className="w-16 h-16 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark rounded-2xl flex items-center justify-center mb-8">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-6">Our Mission</h2>
            <p className="text-lg text-brand-dark/60 dark:text-white/60 leading-relaxed">
              To empower businesses and educational institutions with robust, scalable, and intuitive digital solutions that foster growth and simplify complex processes.
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-brand-dark p-12 rounded-[2.5rem] text-white"
          >
            <div className="w-16 h-16 bg-brand-accent text-brand-dark rounded-2xl flex items-center justify-center mb-8">
              <Eye size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <p className="text-lg text-brand-light/70 leading-relaxed">
              To be a global leader in digital innovation, recognized for our excellence in web development and our commitment to advancing educational technology.
            </p>
          </motion.div>
        </div>

        {/* Why Us */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark dark:text-white mb-4">What Makes Us Unique</h2>
          <p className="text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto">
            We don't just build websites; we build digital assets that work for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Strategic Thinking',
              desc: 'We align every pixel and line of code with your business objectives.',
              icon: Award
            },
            {
              title: 'Modern Stack',
              desc: 'We use the latest technologies to ensure your site is fast, secure, and future-proof.',
              icon: Cpu
            },
            {
              title: 'Ongoing Support',
              desc: 'We are your long-term partners, providing maintenance and optimization as you grow.',
              icon: Settings
            }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl border border-gray-100 dark:border-white/10 bg-white dark:bg-dark-card hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-brand-neon/10 text-brand-neon rounded-xl flex items-center justify-center mb-6">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3">{feature.title}</h3>
              <p className="text-brand-dark/60 dark:text-white/60">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Cpu, Settings } from 'lucide-react';
