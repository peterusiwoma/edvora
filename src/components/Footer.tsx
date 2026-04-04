import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Twitter, Linkedin, Github, Instagram, MessageCircle } from 'lucide-react';
import { BRAND } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Globe className="text-brand-accent w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter">{BRAND.name}</span>
          </Link>
          <p className="text-brand-light/70 max-w-md mb-8">
            {BRAND.tagline}
          </p>
          <div className="flex gap-4">
            <a href={BRAND.socials.twitter} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark transition-all">
              <Twitter size={20} />
            </a>
            <a href={BRAND.socials.linkedin} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark transition-all">
              <Linkedin size={20} />
            </a>
            <a href={BRAND.socials.github} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark transition-all">
              <Github size={20} />
            </a>
            <a href={BRAND.socials.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-dark transition-all">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-brand-light/60">
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brand-accent transition-colors">Our Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-brand-accent transition-colors">Portfolio</Link></li>
            <li><Link to="/resources" className="hover:text-brand-accent transition-colors">Resources</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Contact</h4>
          <ul className="space-y-4 text-brand-light/60">
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-accent" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-brand-accent transition-colors">{BRAND.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle size={18} className="text-brand-accent" />
              <a href="https://wa.me/2349137772630" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">
                WhatsApp: +234 913 777 2630
              </a>
            </li>
            <li className="text-sm">
              <p className="font-semibold text-white/80">Location:</p>
              {BRAND.locations.main}
            </li>
            <li className="text-sm">
              <p className="font-semibold text-white/80">Head Office:</p>
              {BRAND.locations.headOffice}
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4 text-brand-light/40 text-sm">
        <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-brand-light transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-light transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
