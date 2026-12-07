import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Users, Code, Trophy, Zap, Clock, ChevronRight, Activity } from 'lucide-react';

const Dashboard = ({ userName, roadmap, onNavigate }) => {
  const currentDay = roadmap?.days?.find(d => !d.isCompleted) || roadmap?.days?.[0];
  const activeTask = currentDay?.tasks?.[0] || 'Start your first training session';

  const cards = [
    { id: 'resume', title: 'Resume Training', icon: FileText, color: 'bg-emerald-50 text-emerald-600', desc: 'AI Review & Score' },
    { id: 'hr', title: 'HR Questions', icon: Users, color: 'bg-blue-50 text-blue-600', desc: 'Behavioral Prep' },
    { id: 'technical', title: 'Technical Round', icon: Code, color: 'bg-indigo-50 text-indigo-600', desc: 'Domain Specific' },
    { id: 'mock', title: 'Mock Interview', icon: Trophy, color: 'bg-amber-50 text-amber-600', desc: 'Live AI Simulation' },
    { id: 'confidence', title: 'Confidence Booster', icon: Zap, color: 'bg-rose-50 text-rose-600', desc: 'Public Speaking' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 pb-24">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Hi {userName || 'Karthick'} 👋</h1>
          <p className="text-slate-500 font-medium">You're doing great! Keep it up.</p>
        </div>
        
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl flex items-center gap-6">
          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
              <motion.circle 
                cx="48" cy="48" r="40" stroke="#3b82f6" strokeWidth="8" fill="transparent"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 251.2 - (251.2 * 0.65) }} 
                transition={{ duration: 1.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-black text-slate-900 leading-none">65%</span>
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Ready</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-black text-slate-900">Readiness Score</p>
            <p className="text-xs text-slate-500 font-medium mt-1">15% increase from last week</p>
          </div>
        </div>
      </div>

      {/* Middle - Interview Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {cards.map((card) => (
          <motion.div 
            key={card.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => onNavigate(card.id)}
            className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${card.color}`}>
              <card.icon className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-1">{card.title}</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{card.desc}</p>
            <div className="mt-6 flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              Start Now <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Clock className="w-6 h-6 text-blue-600" /> Today's Task
        </h2>
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-[80px] opacity-20" />
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-black italic">Daily Interview Center</h2>
            {!isPremium && (
              <div className="px-4 py-1.5 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-100 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                {4 - interviewCount} Demo Interviews Left
              </div>
            )}
          </div>
          
          {interviewCount === 2 && !isPremium && (
            <div className="mb-8 p-6 bg-blue-600 text-white rounded-[2rem] flex justify-between items-center shadow-2xl">
              <p className="font-bold text-xs italic">Wanna try Face-to-Face mode? <br /> Upgrade to Pro now!</p>
              <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-black text-[10px] uppercase">Upgrade</button>
            </div>
          )}
          <div className="relative z-10 space-y-2">
            <h3 className="text-2xl font-black tracking-tight">"{activeTask}"</h3>
            <p className="text-slate-400 text-sm font-medium">Day {currentDay?.day || 1}: {currentDay?.title}</p>
          </div>
          <button 
            onClick={() => onNavigate('roadmap')}
            className="relative z-10 px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-sm shadow-lg hover:bg-blue-50 transition-all"
          >
            Continue Practice
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
