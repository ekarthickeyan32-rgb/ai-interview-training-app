import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, TrendingUp, Lock, FileCheck, CheckCircle2 } from 'lucide-react';

const ProgressAndCertificate = () => {
  return (
    <div className="p-8 lg:p-12 max-w-6xl mx-auto space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b pb-12">
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter italic">Your Growth</h1>
          <p className="text-slate-500 font-medium text-lg">Visualizing your journey from learner to pro.</p>
        </div>
        <div className="bg-blue-600 text-white px-8 py-5 rounded-[2.5rem] shadow-2xl">
          <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">Interviews Completed</p>
          <p className="text-4xl font-black italic">14</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Weekly Chart Placeholder */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-600" /> Weekly Performance
          </h3>
          <div className="glass-card p-10 h-80 flex items-end justify-between gap-4">
             {[30, 45, 60, 55, 80, 75, 95].map((h, i) => (
               <div key={i} className="flex-1 space-y-4 flex flex-col items-center">
                 <motion.div 
                   initial={{ height: 0 }}
                   animate={{ height: `${h}%` }}
                   className="w-full bg-blue-600 rounded-t-2xl relative group"
                 >
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded hidden group-hover:block transition-all">
                     {h}%
                   </div>
                 </motion.div>
                 <span className="text-[10px] font-black text-slate-300">DAY {i+1}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Certificate Section */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <Award className="w-6 h-6 text-blue-600" /> Readiness Certificate
          </h3>
          <div className="p-1 border-4 border-slate-900 rounded-[3rem] relative group cursor-pointer overflow-hidden">
             <div className="p-8 bg-slate-50 rounded-[2.5rem] space-y-8 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-blue-600/5 text-blue-600 rounded-full flex items-center justify-center opacity-40">
                  <FileCheck className="w-12 h-12" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900 tracking-tight">Interview Mastery</h4>
                  <p className="text-slate-400 font-medium text-sm mt-1 italic">Verified by AI Interview Trainer</p>
                </div>
                <div className="w-full h-px bg-slate-200" />
                <div className="flex justify-between w-full text-[10px] font-black uppercase text-slate-400">
                  <span>ID: AGX-742-99</span>
                  <span>ISSUE DATE: 11/04/2026</span>
                </div>
             </div>
             
             {/* Locked Overlay */}
             <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm flex flex-col items-center justify-center p-12 text-center text-white group-hover:bg-slate-900/80 transition-all">
                <Lock className="w-12 h-12 text-blue-400 mb-6" />
                <h4 className="text-2xl font-black tracking-tight mb-2">Unlock Your Certificate</h4>
                <p className="text-slate-400 text-sm font-medium mb-10 leading-relaxed">
                  Complete **2 more Technical Mock Interviews** and maintain a Score above 80% to earn this.
                </p>
                <button className="px-10 py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-xl shadow-blue-500/20">
                  Get Started
                </button>
             </div>
          </div>
        </div>
      </div>

      <div className="p-10 bg-slate-900 rounded-[3rem] text-white">
        <div className="flex items-center gap-3 mb-8">
           <CheckCircle2 className="w-6 h-6 text-emerald-400" />
           <h3 className="text-xl font-black uppercase tracking-tight">Skill Improvement Graph</h3>
        </div>
        <div className="space-y-6">
           {[
             { label: 'Technical Depth', val: 75 },
             { label: 'Communication Flow', val: 90 },
             { label: 'Problem Solving', val: 65 }
           ].map((skill, i) => (
             <div key={i} className="space-y-2">
               <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-400">
                 <span>{skill.label}</span>
                 <span className="text-blue-400">{skill.val}%</span>
               </div>
               <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${skill.val}%` }}
                   className="h-full bg-blue-600"
                 />
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressAndCertificate;
