import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import FAQ from '../components/FAQ';

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-6 bg-white dark:bg-dark-bg transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-brand-dark dark:text-white mb-6"
          >
            Our <span className="text-gradient">Core Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            We combine technical expertise with creative vision to deliver digital solutions that drive real business results.
          </motion.p>
        </div>

        <div className="space-y-24">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row items-center gap-16 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1">
                <div className="w-16 h-16 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-brand-dark/20">
                  <service.icon size={32} />
                </div>
                <h2 className="text-4xl font-bold text-brand-dark dark:text-white mb-6">{service.title}</h2>
                <p className="text-lg text-brand-dark/60 dark:text-white/60 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3 text-brand-dark dark:text-white font-medium">
                      <CheckCircle2 className="text-brand-neon shrink-0" size={20} />
                      {benefit}
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark px-8 py-4 rounded-full font-bold hover:bg-brand-blue dark:hover:bg-brand-neon transition-all"
                >
                  Request This Service
                  <ArrowRight size={20} />
                </Link>
              </div>
              <div className="flex-1 w-full">
                <div className="relative">
                  <div className="absolute inset-0 bg-brand-neon/10 rounded-[3rem] translate-x-4 translate-y-4 -z-10" />
                  <img
                    src={`https://picsum.photos/seed/${service.id}/800/600`}
                    alt={service.title}
                    className="rounded-[3rem] shadow-2xl w-full object-cover aspect-4/3"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <FAQ />
      </div>
    </div>
  );
}
