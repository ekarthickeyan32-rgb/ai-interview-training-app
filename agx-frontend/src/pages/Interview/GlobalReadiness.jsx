import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, CheckCircle, Smartphone, Languages } from 'lucide-react';

const GlobalReadiness = () => {
  const readiness = [
    { country: 'India', flag: '🇮🇳', score: 85, focus: 'Tech Depth' },
    { country: 'USA', flag: '🇺🇸', score: 62, focus: 'Ownership' },
    { country: 'Germany', flag: '🇩🇪', score: 45, focus: 'Accuracy' },
    { country: 'Japan', flag: '🇯🇵', score: 30, focus: 'Politeness' }
  ];

  return (
    <div className="p-10 lg:p-14 max-w-6xl mx-auto space-y-16">
      <div className="space-y-4">
        <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Global Interview Readiness</h1>
        <p className="text-slate-500 font-medium text-lg">Your score varies based on each country's unique interview culture.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {readiness.map((r, i) => (
          <div key={i} className="glass-card p-10 flex flex-col items-center text-center space-y-6 group hover:border-blue-600 transition-all">
            <div className="text-6xl mb-2">{r.flag}</div>
            <div>
              <h3 className="text-xl font-black text-slate-900">{r.country}</h3>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Focus: {r.focus}</p>
            </div>
            
            <div className="relative w-24 h-24">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                <motion.circle 
                  cx="48" cy="48" r="40" stroke={r.score > 70 ? "#10b981" : "#3b82f6"} strokeWidth="6" fill="transparent"
                  strokeDasharray="251.2"
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset: 251.2 - (251.2 * r.score) / 100 }}
                  transition={{ duration: 1 }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-black text-slate-900 text-lg">{r.score}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="p-12 bg-slate-900 rounded-[3.5rem] text-white flex flex-col justify-between space-y-8">
           <div className="space-y-4">
              <h3 className="text-2xl font-black flex items-center gap-3"><Languages className="w-6 h-6 text-blue-400" /> Language Comfort</h3>
              <div className="space-y-6">
                 {['English Speak', 'Tamil Explanation', 'Technical Keywords'].map((l, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                        <span>{l}</span>
                        <span>{90 - (i*15)}%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600" style={{ width: `${90-(i*15)}%` }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="p-12 bg-white rounded-[3.5rem] border-2 border-slate-100 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
             <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><Target className="w-6 h-6 text-blue-600" /> Recommended Market</h3>
             <p className="text-slate-500 font-medium leading-relaxed">Based on your current data, you have a **High Probability** of getting hired in the **Indian MNC and Middle-East** markets.</p>
          </div>
          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs">Switch to Global Mode</button>
        </div>
      </div>
    </div>
  );
};

export default GlobalReadiness;
