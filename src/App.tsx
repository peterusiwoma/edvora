import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Education from './pages/Education';
import Contact from './pages/Contact';
import PricingCalculator from './pages/PricingCalculator';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Chatbot from './components/Chatbot';
import WhatsAppIcon from './components/WhatsAppIcon';
import WelcomePopup from './components/WelcomePopup';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/resources" element={<Education />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/pricing" element={<PricingCalculator />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/booking" element={<Booking />} />
            </Routes>
          </main>
          <Chatbot />
          <WhatsAppIcon />
          <WelcomePopup />
          <ScrollToTop />
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}
