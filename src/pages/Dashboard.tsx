import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Clock, 
  FileText, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut,
  ChevronRight,
  Download,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const sidebarItems = [
  { id: 'overview', name: 'Overview', icon: LayoutDashboard },
  { id: 'projects', name: 'My Projects', icon: Briefcase },
  { id: 'milestones', name: 'Milestones', icon: Clock },
  { id: 'documents', name: 'Documents', icon: FileText },
  { id: 'messages', name: 'Messages', icon: MessageSquare },
  { id: 'settings', name: 'Settings', icon: Settings },
];

const projects = [
  {
    id: 'PRJ-001',
    name: 'EduStream Portal V2',
    status: 'In Progress',
    progress: 65,
    deadline: 'April 25, 2024',
    milestones: [
      { name: 'UI/UX Design', status: 'completed' },
      { name: 'Frontend Dev', status: 'in-progress' },
      { name: 'Backend Integration', status: 'pending' },
    ]
  }
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="pt-24 min-h-screen bg-gray-50 dark:bg-dark-bg flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-dark-card border-r border-gray-100 dark:border-white/10 p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-full bg-brand-dark dark:bg-brand-accent flex items-center justify-center text-white dark:text-brand-dark font-bold">
            JD
          </div>
          <div>
            <h4 className="font-bold text-brand-dark dark:text-white text-sm">John Doe</h4>
            <p className="text-xs text-brand-dark/50 dark:text-white/50">Client Account</p>
          </div>
        </div>

        <nav className="flex-grow space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                activeTab === item.id
                  ? 'bg-brand-dark text-white shadow-lg'
                  : 'text-brand-dark/60 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/5'
              )}
            >
              <item.icon size={18} />
              {item.name}
            </button>
          ))}
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all mt-auto">
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {/* Content */}
      <main className="flex-grow p-6 md:p-10">
        <div className="max-w-5xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-brand-dark dark:text-white">Welcome back, John!</h1>
              <p className="text-brand-dark/50 dark:text-white/50">Here's what's happening with your projects.</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative w-10 h-10 rounded-full bg-white dark:bg-dark-card border border-gray-100 dark:border-white/10 flex items-center justify-center text-brand-dark dark:text-white hover:bg-gray-50 transition-all">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white dark:border-dark-bg rounded-full" />
              </button>
              <button className="bg-brand-dark dark:bg-brand-accent text-white dark:text-brand-dark px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-brand-dark/10">
                New Request
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-white/10 shadow-sm">
              <p className="text-xs text-brand-dark/50 dark:text-white/50 uppercase font-bold tracking-widest mb-2">Active Projects</p>
              <h3 className="text-3xl font-bold text-brand-dark dark:text-white">01</h3>
            </div>
            <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-white/10 shadow-sm">
              <p className="text-xs text-brand-dark/50 dark:text-white/50 uppercase font-bold tracking-widest mb-2">Total Spent</p>
              <h3 className="text-3xl font-bold text-brand-dark dark:text-white">₦850,000</h3>
            </div>
            <div className="bg-white dark:bg-dark-card p-6 rounded-3xl border border-gray-100 dark:border-white/10 shadow-sm">
              <p className="text-xs text-brand-dark/50 dark:text-white/50 uppercase font-bold tracking-widest mb-2">Support Tickets</p>
              <h3 className="text-3xl font-bold text-brand-dark dark:text-white">00</h3>
            </div>
          </div>

          {/* Project Card */}
          <div className="bg-white dark:bg-dark-card rounded-[2rem] border border-gray-100 dark:border-white/10 shadow-xl overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
              <h3 className="text-xl font-bold text-brand-dark dark:text-white">Current Project</h3>
              <span className="px-4 py-1 bg-brand-neon/10 text-brand-neon text-xs font-bold rounded-full">
                {projects[0].status}
              </span>
            </div>
            <div className="p-8">
              <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
                <div className="flex-grow">
                  <h4 className="text-2xl font-bold text-brand-dark dark:text-white mb-2">{projects[0].name}</h4>
                  <p className="text-brand-dark/50 dark:text-white/50 mb-6 flex items-center gap-2">
                    <Clock size={16} />
                    Next Milestone: Backend Integration (April 15)
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-brand-dark dark:text-white">Overall Progress</span>
                      <span className="text-brand-neon">{projects[0].progress}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${projects[0].progress}%` }}
                        className="h-full bg-brand-neon"
                      />
                    </div>
                  </div>
                </div>
                <div className="shrink-0 space-y-4">
                  <button className="w-full flex items-center justify-between gap-4 px-6 py-3 bg-gray-50 dark:bg-white/5 rounded-xl text-sm font-bold text-brand-dark dark:text-white hover:bg-gray-100 transition-all">
                    <div className="flex items-center gap-3">
                      <FileText size={18} className="text-brand-neon" />
                      Project Proposal
                    </div>
                    <Download size={16} />
                  </button>
                  <button className="w-full flex items-center justify-between gap-4 px-6 py-3 bg-gray-50 dark:bg-white/5 rounded-xl text-sm font-bold text-brand-dark dark:text-white hover:bg-gray-100 transition-all">
                    <div className="flex items-center gap-3">
                      <FileText size={18} className="text-brand-neon" />
                      Invoice #INV-2024-01
                    </div>
                    <Download size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projects[0].milestones.map((m, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-bold text-brand-dark dark:text-white text-sm">{m.name}</h5>
                      {m.status === 'completed' ? (
                        <CheckCircle2 size={18} className="text-brand-accent" />
                      ) : m.status === 'in-progress' ? (
                        <Clock size={18} className="text-brand-neon animate-pulse" />
                      ) : (
                        <AlertCircle size={18} className="text-gray-300" />
                      )}
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-dark/40 dark:text-white/40">
                      {m.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
