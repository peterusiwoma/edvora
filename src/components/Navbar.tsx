import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Sun, Moon, LayoutDashboard } from 'lucide-react';
import { BRAND } from '../constants';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Resources', path: '/resources' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled 
          ? 'bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-dark dark:bg-brand-accent rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Globe className="text-brand-accent dark:text-brand-dark w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-brand-dark dark:text-white">
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-brand-neon',
                location.pathname === link.path 
                  ? 'text-brand-neon' 
                  : 'text-brand-dark/70 dark:text-white/70'
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200 dark:border-white/10">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-brand-dark dark:text-white transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <Link
              to="/dashboard"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-brand-dark dark:text-white transition-colors"
              title="Client Dashboard"
            >
              <LayoutDashboard size={20} />
            </Link>

            <Link
              to="/contact"
              className="bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark px-6 py-2 rounded-full text-sm font-semibold hover:bg-brand-blue dark:hover:bg-brand-neon transition-colors shadow-lg shadow-brand-dark/20"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-brand-dark dark:text-white"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            className="text-brand-dark dark:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-dark-bg border-t border-gray-100 dark:border-white/10 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'text-lg font-medium py-2',
                  location.pathname === link.path 
                    ? 'text-brand-neon' 
                    : 'text-brand-dark/70 dark:text-white/70'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-lg font-medium py-2 text-brand-dark/70 dark:text-white/70"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark px-6 py-3 rounded-xl text-center font-semibold"
            >
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
