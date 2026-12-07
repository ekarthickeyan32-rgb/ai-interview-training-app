import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, ArrowRight, PlayCircle, BookOpen } from 'lucide-react';

const ProgressTracker = () => {
  const stats = [
    { label: 'Roadmap Completion', val: 14, total: 100, color: 'bg-blue-600' },
    { label: 'Technical Score', val: 72, total: 100, color: 'bg-emerald-500' },
    { label: 'Confidence Score', val: 85, total: 100, color: 'bg-amber-500' }
  ];

  const recentActivities = [
    { date: 'Today', title: 'Day 1: Basics Completed', status: 'done' },
    { date: 'Yesterday', title: 'English Speaking Task', status: 'done' },
    { date: '2 days ago', title: 'Confidence Affirmation', status: 'done' }
  ];

  return (
    <div className="p-10 max-w-5xl mx-auto space-y-12">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Your Progress</h1>
        <p className="text-slate-500 font-medium">Tracking your journey to the dream job.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="glass-card p-8 border-b-4 border-b-slate-100 odd:border-b-blue-600">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{s.label}</p>
            <h2 className="text-4xl font-black text-slate-900 my-4">{s.val}%</h2>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${s.val}%` }}
                className={`h-full ${s.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-blue-600" /> Recent Milestones
          </h3>
          <div className="space-y-4">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl group hover:bg-white hover:shadow-xl hover:shadow-blue-500/5 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{act.title}</h4>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{act.date}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black tracking-tight">Daily Summary</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              You are currently in the **Top 5%** of candidates preparing for Software roles. Keep up the consistency!
            </p>
          </div>
          <button className="mt-10 w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-blue-50 transition-all">
            <PlayCircle className="w-4 h-4" /> Next Module
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
