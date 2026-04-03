import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Check, ArrowRight, Info } from 'lucide-react';

const projectTypes = [
  { id: 'portfolio', name: 'Portfolio Website', basePrice: 150000 },
  { id: 'business', name: 'Business Website', basePrice: 250000 },
  { id: 'school', name: 'School Portal', basePrice: 500000 },
  { id: 'ecommerce', name: 'E-commerce Store', basePrice: 400000 },
  { id: 'custom', name: 'Custom Web App', basePrice: 700000 },
];

const features = [
  { id: 'seo', name: 'Advanced SEO Optimization', price: 50000 },
  { id: 'cms', name: 'Content Management System', price: 80000 },
  { id: 'payment', name: 'Payment Integration', price: 70000 },
  { id: 'auth', name: 'User Authentication', price: 100000 },
  { id: 'multilang', name: 'Multi-language Support', price: 60000 },
  { id: 'maintenance', name: '1 Year Maintenance', price: 120000 },
];

export default function PricingCalculator() {
  const [selectedType, setSelectedType] = useState(projectTypes[0]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const toggleFeature = (id: string) => {
    setSelectedFeatures(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    const featuresTotal = features
      .filter(f => selectedFeatures.includes(f.id))
      .reduce((sum, f) => sum + f.price, 0);
    return selectedType.basePrice + featuresTotal;
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-brand-dark dark:text-white mb-6">Smart Pricing Calculator</h1>
          <p className="text-xl text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto">
            Get an instant estimate for your project. Transparent pricing, no hidden costs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Options */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-brand-neon text-brand-dark rounded-full flex items-center justify-center text-sm">1</span>
                Select Project Type
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projectTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      selectedType.id === type.id
                        ? 'border-brand-neon bg-brand-neon/5 shadow-lg'
                        : 'border-gray-200 dark:border-white/10 bg-white dark:bg-dark-card hover:border-brand-neon/50'
                    }`}
                  >
                    <h4 className="font-bold text-brand-dark dark:text-white mb-1">{type.name}</h4>
                    <p className="text-sm text-brand-dark/50 dark:text-white/50">Starting from ₦{type.basePrice.toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-brand-neon text-brand-dark rounded-full flex items-center justify-center text-sm">2</span>
                Add Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => toggleFeature(feature.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                      selectedFeatures.includes(feature.id)
                        ? 'border-brand-neon bg-brand-neon/5 shadow-lg'
                        : 'border-gray-200 dark:border-white/10 bg-white dark:bg-dark-card hover:border-brand-neon/50'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-brand-dark dark:text-white mb-1">{feature.name}</h4>
                      <p className="text-sm text-brand-dark/50 dark:text-white/50">+₦{feature.price.toLocaleString()}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedFeatures.includes(feature.id)
                        ? 'bg-brand-neon border-brand-neon text-brand-dark'
                        : 'border-gray-300 dark:border-white/20'
                    }`}>
                      {selectedFeatures.includes(feature.id) && <Check size={14} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-brand-dark text-white p-8 rounded-[2.5rem] shadow-2xl">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <Calculator className="text-brand-neon" />
                Project Summary
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-brand-light/60">{selectedType.name}</span>
                  <span className="font-bold">₦{selectedType.basePrice.toLocaleString()}</span>
                </div>
                {selectedFeatures.map(fid => {
                  const f = features.find(feat => feat.id === fid);
                  return (
                    <div key={fid} className="flex justify-between items-center text-sm">
                      <span className="text-brand-light/60">{f?.name}</span>
                      <span>₦{f?.price.toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center mb-10">
                <span className="text-xl font-bold">Total Estimate</span>
                <span className="text-3xl font-bold text-brand-neon">₦{calculateTotal().toLocaleString()}</span>
              </div>

              <div className="bg-white/5 p-4 rounded-xl mb-8 flex gap-3 items-start">
                <Info size={18} className="text-brand-accent shrink-0 mt-1" />
                <p className="text-xs text-brand-light/50">
                  This is an estimated cost. Final pricing may vary based on specific requirements and complexity.
                </p>
              </div>

              <button className="w-full bg-brand-accent text-brand-dark py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-neon transition-all group">
                Get Formal Proposal
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
