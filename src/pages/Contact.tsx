import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Twitter, Linkedin, Github, Instagram } from 'lucide-react';
import { BRAND } from '../constants';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl font-bold text-brand-dark mb-8">
              Let's Build Something <span className="text-gradient">Great Together</span>
            </h1>
            <p className="text-xl text-brand-dark/60 mb-12 leading-relaxed">
              Have a project in mind or just want to say hi? We'd love to hear from you. Fill out the form and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-brand-dark text-white rounded-2xl flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark mb-1">Email Us</h4>
                  <a href={`mailto:${BRAND.email}`} className="text-brand-dark/60 hover:text-brand-neon transition-colors">
                    {BRAND.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-brand-dark text-white rounded-2xl flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark mb-1">Contact Us</h4>
                  <a href="https://wa.me/2349137772630" target="_blank" rel="noopener noreferrer" className="text-brand-dark/60 hover:text-brand-neon transition-colors block mb-1">
                    WhatsApp: +234 913 777 2630
                  </a>
                  {BRAND.phones.map(phone => (
                    <p key={phone} className="text-brand-dark/60">{phone}</p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-brand-dark text-white rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark mb-1">Our Locations</h4>
                  <p className="text-brand-dark/60 font-semibold">Head Office:</p>
                  <p className="text-brand-dark/60 mb-2">{BRAND.locations.headOffice}</p>
                  <p className="text-brand-dark/60 font-semibold">Branch:</p>
                  <p className="text-brand-dark/60">{BRAND.locations.main}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-brand-dark mb-6">Follow Us</h4>
              <div className="flex gap-4">
                {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-brand-dark hover:bg-brand-dark hover:text-white transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl shadow-brand-dark/10 border border-gray-100"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-dark">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-dark">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-brand-dark">Subject</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 outline-none transition-all">
                  <option>Web Development</option>
                  <option>School Portal</option>
                  <option>Educational Platform</option>
                  <option>Other Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-brand-dark">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 outline-none transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-brand-dark text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-blue transition-all shadow-xl shadow-brand-dark/20 group"
              >
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
