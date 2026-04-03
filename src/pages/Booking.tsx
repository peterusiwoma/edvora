import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, User, Mail, MessageSquare, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import { format, addDays, startOfToday, isSameDay, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isBefore } from 'date-fns';
import { cn } from '../lib/utils';

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [step, setStep] = useState(1);

  const days = eachDayOfInterval({ start: startOfMonth(currentMonth), end: endOfMonth(currentMonth) });

  return (
    <div className="pt-32 pb-24 px-6 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-brand-dark dark:text-white mb-6">Book a Consultation</h1>
          <p className="text-xl text-brand-dark/60 dark:text-white/60 max-w-2xl mx-auto">Schedule a 30-minute discovery call with our experts.</p>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-[3rem] shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-brand-dark p-10 text-white">
            <div className="w-16 h-16 bg-brand-accent rounded-2xl flex items-center justify-center text-brand-dark mb-8"><CalendarIcon size={32} /></div>
            <h3 className="text-2xl font-bold mb-4">Discovery Call</h3>
            <p className="text-brand-light/60 mb-8 leading-relaxed">Discuss your goals, technical requirements, and how EDVORA can help you scale.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-sm"><Clock className="text-brand-neon" size={20} /><span>30 Minutes</span></div>
              <div className="flex items-center gap-4 text-sm"><Globe className="text-brand-neon" size={20} /><span>Google Meet / Zoom</span></div>
              {selectedDate && selectedTime && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-xs text-brand-accent uppercase font-bold mb-1">Selected Slot</p>
                  <p className="font-bold">{format(selectedDate, 'MMMM dd, yyyy')}</p>
                  <p className="text-brand-light/60">{selectedTime}</p>
                </motion.div>
              )}
            </div>
          </div>

          <div className="flex-grow p-10">
            {step === 1 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-xl font-bold text-brand-dark dark:text-white">Select Date & Time</h4>
                  <div className="flex gap-2">
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg"><ChevronLeft size={20} /></button>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg"><ChevronRight size={20} /></button>
                  </div>
                </div>
                <div className="mb-10">
                  <p className="text-center font-bold mb-4 dark:text-white">{format(currentMonth, 'MMMM yyyy')}</p>
                  <div className="grid grid-cols-7 gap-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-[10px] uppercase font-bold text-brand-dark/40 dark:text-white/40 py-2">{d}</div>)}
                    {days.map((day, i) => {
                      const isPast = isBefore(day, startOfToday());
                      const isSelected = isSameDay(day, selectedDate);
                      return (
                        <button key={i} disabled={isPast} onClick={() => setSelectedDate(day)} className={cn('aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all', isPast ? 'text-gray-200 dark:text-white/5 cursor-not-allowed' : 'hover:bg-brand-neon/10 dark:hover:bg-brand-neon/5', isSelected ? 'bg-brand-neon text-brand-dark font-bold shadow-lg' : 'text-brand-dark dark:text-white')}>{format(day, 'd')}</button>
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-sm font-bold text-brand-dark dark:text-white">Available Times</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map(time => (
                      <button key={time} onClick={() => setSelectedTime(time)} className={cn('py-3 rounded-xl border-2 text-xs font-bold transition-all', selectedTime === time ? 'border-brand-neon bg-brand-neon/5 text-brand-dark dark:text-white shadow-md' : 'border-gray-100 dark:border-white/5 text-brand-dark/60 dark:text-white/60 hover:border-brand-neon/30')}>{time}</button>
                    ))}
                  </div>
                </div>
                <button disabled={!selectedTime} onClick={() => setStep(2)} className="w-full mt-10 bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark py-4 rounded-xl font-bold disabled:opacity-50 transition-all">Continue</button>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <button onClick={() => setStep(1)} className="text-sm font-bold text-brand-neon flex items-center gap-2 mb-4"><ChevronLeft size={16} /> Back</button>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">Your Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-dark/60 dark:text-white/60 uppercase">Full Name</label>
                    <div className="relative"><User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} /><input type="text" placeholder="John Doe" className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 outline-none focus:border-brand-neon transition-all dark:text-white" /></div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-dark/60 dark:text-white/60 uppercase">Email Address</label>
                    <div className="relative"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} /><input type="email" placeholder="john@example.com" className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 outline-none focus:border-brand-neon transition-all dark:text-white" /></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-brand-dark/60 dark:text-white/60 uppercase">Project Brief</label>
                  <div className="relative"><MessageSquare className="absolute left-4 top-4 text-gray-400" size={18} /><textarea rows={4} placeholder="Tell us a bit about what you're looking for..." className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 outline-none focus:border-brand-neon transition-all dark:text-white resize-none" /></div>
                </div>
                <button className="w-full bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark py-5 rounded-xl font-bold text-lg shadow-xl shadow-brand-dark/20 hover:scale-[1.02] transition-all">Confirm Booking</button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
