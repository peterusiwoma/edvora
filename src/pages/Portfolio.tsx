import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO } from '../constants';
import { ExternalLink, Github, X, CheckCircle2, TrendingUp, Target, Zap } from 'lucide-react';

const categories = ['All', 'School Portal', 'Business Website', 'Portfolio', 'Educational Platform'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof PORTFOLIO[0] | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-6 bg-white dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-brand-dark dark:text-white mb-6">Our Portfolio</h1>
          <p className="text-xl text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto">
            Explore our latest projects and see how we've helped brands transform their digital presence.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark shadow-lg' 
                : 'bg-gray-100 dark:bg-white/5 text-brand-dark/60 dark:text-white/60 hover:bg-gray-200 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white dark:bg-dark-card rounded-[2rem] overflow-hidden border border-gray-100 dark:border-white/10 hover:shadow-2xl transition-all"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="px-6 py-3 bg-white rounded-full flex items-center justify-center gap-2 text-brand-dark font-bold hover:bg-brand-accent transition-colors"
                    >
                      View Case Study
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-brand-neon text-xs font-bold uppercase tracking-widest mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-bold text-brand-dark dark:text-white">{project.title}</h3>
                    </div>
                  </div>
                  <p className="text-brand-dark/60 dark:text-white/60 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-bold bg-gray-100 dark:bg-white/5 text-brand-dark/60 dark:text-white/60 px-3 py-1 rounded-full uppercase tracking-tighter">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-dark-card rounded-[3rem] shadow-2xl overflow-y-auto"
              >
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-8 right-8 w-12 h-12 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center text-brand-dark dark:text-white hover:bg-brand-neon hover:text-brand-dark transition-all z-10"
                >
                  <X size={24} />
                </button>

                <div className="p-8 md:p-12">
                  <div className="mb-12">
                    <span className="text-brand-neon text-sm font-bold uppercase tracking-widest mb-4 block">{selectedProject.category}</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-dark dark:text-white mb-6">{selectedProject.title}</h2>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tech.map(t => (
                        <span key={t} className="px-4 py-1 bg-gray-100 dark:bg-white/5 text-brand-dark/60 dark:text-white/60 rounded-full text-xs font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full aspect-video object-cover rounded-[2rem] mb-12 shadow-xl"
                    referrerPolicy="no-referrer"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-12">
                      <div>
                        <h4 className="text-xl font-bold text-brand-dark dark:text-white mb-4 flex items-center gap-2">
                          <Target className="text-brand-neon" /> The Problem
                        </h4>
                        <p className="text-brand-dark/60 dark:text-white/60 leading-relaxed">
                          The client was struggling with an outdated digital presence that failed to convert visitors. They needed a modern, high-performance solution that could handle complex user interactions while maintaining a premium brand feel.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-brand-dark dark:text-white mb-4 flex items-center gap-2">
                          <Zap className="text-brand-neon" /> The Solution
                        </h4>
                        <p className="text-brand-dark/60 dark:text-white/60 leading-relaxed">
                          We developed a custom {selectedProject.category} using {selectedProject.tech.join(', ')}. The focus was on speed, security, and a seamless user experience. We implemented advanced animations and a responsive design that works across all devices.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-brand-dark dark:text-white mb-4 flex items-center gap-2">
                          <CheckCircle2 className="text-brand-neon" /> Key Features
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {['Real-time Analytics', 'Secure Payments', 'Custom CMS', 'Mobile Optimized', 'SEO Ready', 'Cloud Hosting'].map(f => (
                            <li key={f} className="flex items-center gap-2 text-sm text-brand-dark/60 dark:text-white/60">
                              <CheckCircle2 size={16} className="text-brand-accent" /> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-3xl border border-gray-100 dark:border-white/10">
                        <h4 className="text-lg font-bold text-brand-dark dark:text-white mb-6 flex items-center gap-2">
                          <TrendingUp className="text-brand-neon" /> Results
                        </h4>
                        <div className="space-y-6">
                          <div>
                            <p className="text-3xl font-bold text-brand-dark dark:text-white">150%</p>
                            <p className="text-xs text-brand-dark/40 dark:text-white/40 uppercase font-bold tracking-widest">Traffic Increase</p>
                          </div>
                          <div>
                            <p className="text-3xl font-bold text-brand-dark dark:text-white">45%</p>
                            <p className="text-xs text-brand-dark/40 dark:text-white/40 uppercase font-bold tracking-widest">Conversion Rate</p>
                          </div>
                          <div>
                            <p className="text-3xl font-bold text-brand-dark dark:text-white">0.8s</p>
                            <p className="text-xs text-brand-dark/40 dark:text-white/40 uppercase font-bold tracking-widest">Load Time</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <button className="w-full bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-blue transition-all">
                          Live Demo <ExternalLink size={18} />
                        </button>
                        <button className="w-full border-2 border-gray-100 dark:border-white/10 text-brand-dark dark:text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
                          View Code <Github size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
