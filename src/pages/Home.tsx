import React from 'react';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import { motion } from 'motion/react';
import { PORTFOLIO, TESTIMONIALS, STATS } from '../constants';
import { ArrowRight, Star, LayoutDashboard, Bot, Calculator, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <Hero />
      
      {/* Stats Section */}
      <section className="py-20 bg-brand-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 mb-4 text-brand-accent">
                  <stat.icon size={24} />
                </div>
                <h3 className="text-4xl font-bold mb-1">{stat.value}</h3>
                <p className="text-brand-light/50 text-sm uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />

      {/* High-End Features Showcase */}
      <section className="py-24 px-6 bg-white dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark dark:text-white mb-4">The EDVORA Edge</h2>
            <p className="text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto">
              We go beyond standard development to provide high-end features that make your brand stand out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Client Portal', desc: 'Private dashboard to track your project in real-time.', icon: LayoutDashboard, path: '/dashboard' },
              { title: 'AI Assistant', desc: '24/7 smart support and consultation for your users.', icon: Bot, path: '#' },
              { title: 'Smart Pricing', desc: 'Instant, transparent project estimates in seconds.', icon: Calculator, path: '/pricing' },
              { title: 'Expert Booking', desc: 'Schedule direct consultations with our tech leads.', icon: Calendar, path: '/booking' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-[2rem] bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-white/10 text-center group"
              >
                <div className="w-14 h-14 bg-brand-dark dark:bg-brand-accent rounded-2xl flex items-center justify-center text-white dark:text-brand-dark mx-auto mb-6 group-hover:rotate-12 transition-transform">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-brand-dark/50 dark:text-white/50 mb-6">{feature.desc}</p>
                <Link to={feature.path} className="text-brand-neon font-bold text-sm flex items-center justify-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">Featured Work</h2>
              <p className="text-brand-dark/60 max-w-xl text-lg">
                A glimpse into the digital experiences we've crafted for our clients.
              </p>
            </div>
            <Link to="/portfolio" className="bg-brand-dark text-white px-8 py-4 rounded-full font-bold hover:bg-brand-blue transition-all">
              View All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PORTFOLIO.slice(0, 2).map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-dark/90 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-brand-accent text-sm font-bold mb-2">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/70 mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] uppercase tracking-widest bg-white/10 text-white px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <div className="flex justify-center gap-1 text-brand-accent">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10"
              >
                <p className="text-lg text-brand-light/80 italic mb-8">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-sm text-brand-light/40">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-dark-card">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-neon/10 text-brand-neon text-xs font-bold mb-6 uppercase tracking-widest">
            Stay Updated
          </div>
          <h2 className="text-4xl font-bold text-brand-dark dark:text-white mb-6">Join the EDVORA Community</h2>
          <p className="text-brand-dark/60 dark:text-white/60 mb-10 text-lg">
            Get the latest tech insights, tutorials, and exclusive offers delivered straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-grow px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 outline-none focus:border-brand-neon transition-all dark:text-white"
              required
            />
            <button className="bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark px-8 py-4 rounded-2xl font-bold hover:bg-brand-blue dark:hover:bg-brand-neon transition-all shadow-xl shadow-brand-dark/10">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-tech rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-neon/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Ready to build something <span className="text-brand-neon">extraordinary?</span>
            </h2>
            <p className="text-xl text-brand-light/70 mb-12 max-w-2xl mx-auto">
              Let's collaborate to bring your digital vision to life. Our team is ready to help you grow.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-brand-dark px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-accent transition-all shadow-2xl"
            >
              Start Your Project
              <ArrowRight size={24} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
