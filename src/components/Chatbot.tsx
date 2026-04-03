import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm Edvora AI. How can I help you build your digital future today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: "You are Edvora AI, a helpful sales and support assistant for EDVORA, a digital tech brand. EDVORA specializes in Web Development, School Portals, Business Websites, and EdTech solutions. Your goal is to answer questions about EDVORA's services, recommend the right solutions, and encourage users to book a consultation or use the pricing calculator. Be professional, tech-savvy, and concise.",
        },
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm sorry, I couldn't process that. How else can I help?" }]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having a bit of trouble connecting. Please try again later or contact us directly!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-white dark:bg-dark-card rounded-[2rem] shadow-2xl border border-gray-100 dark:border-white/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-dark p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center text-brand-dark">
                  <Bot size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Edvora AI</h4>
                  <p className="text-[10px] text-brand-accent flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
                    Online & Ready
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-brand-accent transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow p-6 overflow-y-auto space-y-4 scroll-smooth"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-brand-dark text-white rounded-tr-none' 
                      : 'bg-gray-100 dark:bg-white/5 text-brand-dark dark:text-white rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-white/5 p-4 rounded-2xl rounded-tl-none">
                    <Loader2 className="animate-spin text-brand-neon" size={20} />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100 dark:border-white/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-grow bg-gray-50 dark:bg-white/5 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-neon outline-none dark:text-white"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="w-12 h-12 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark rounded-xl flex items-center justify-center hover:bg-brand-blue dark:hover:bg-brand-neon transition-all disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform relative group"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-neon rounded-full border-4 border-white dark:border-dark-bg" />
        
        {/* Tooltip */}
        {!isOpen && (
          <div className="absolute right-20 bg-white dark:bg-dark-card px-4 py-2 rounded-xl shadow-xl border border-gray-100 dark:border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <p className="text-sm font-bold text-brand-dark dark:text-white flex items-center gap-2">
              <Sparkles size={16} className="text-brand-neon" />
              Chat with Edvora AI
            </p>
          </div>
        )}
      </button>
    </div>
  );
}
