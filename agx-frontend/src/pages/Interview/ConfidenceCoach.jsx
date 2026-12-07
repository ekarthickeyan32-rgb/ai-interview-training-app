import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Mic, Wind, Sun, ThumbsUp, ChevronRight } from 'lucide-react';

const ConfidenceCoach = () => {
  const [activeTask, setActiveTask] = useState(0);

  const dailyTasks = [
    { title: "2-Minute Self-Talk", desc: "Speak about your childhood in English or Tamil for 2 minutes without stopping.", icon: Mic, type: "Speaking" },
    { title: "Mirror Practice", desc: "Stand in front of a mirror and say 'I am ready for this' five times with a smile.", icon: Wind, type: "Visual" },
    { title: "Body Language Check", desc: "Practice sitting straight and maintaining high-power poses for 1 minute.", icon: Sun, type: "Posture" }
  ];

  const affirmations = [
    "I am worthy of this job.",
    "My communication is improving every day.",
    "I am confident, calm, and prepared.",
    "Language is just a tool; my skills are more important."
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 pb-20">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">AI Confidence Coach</h1>
          <p className="text-slate-500 font-medium italic">"Small steps everyday lead to big success."</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Daily Tasks */}
        <div className="space-y-6">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">Today's Tasks</h2>
          <div className="space-y-4">
            {dailyTasks.map((task, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer ${activeTask === idx ? 'border-blue-600 bg-blue-50 shadow-xl shadow-blue-600/5' : 'border-slate-100 hover:border-slate-200'}`}
                onClick={() => setActiveTask(idx)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${activeTask === idx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <task.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-100 px-2 py-1 rounded-full">{task.type}</span>
                </div>
                <h3 className="font-black text-slate-900 mb-1">{task.title}</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{task.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Affirmations Wheel */}
        <div className="space-y-6">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">Daily Affirmation</h2>
          <div className="aspect-square bg-slate-900 rounded-[3rem] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-all blur-3xl" />
            <ThumbsUp className="w-12 h-12 text-blue-500 mb-6 animate-bounce" />
            <AnimatePresence mode='wait'>
              <motion.p 
                key={activeTask}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-2xl font-black text-white leading-tight italic tracking-tight"
              >
                "{affirmations[activeTask % affirmations.length]}"
              </motion.p>
            </AnimatePresence>
            <button className="mt-10 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-400">
              Next Affirmation <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
            <h4 className="text-sm font-black text-emerald-900 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Rural User Tip
            </h4>
            <p className="text-xs text-emerald-700 leading-relaxed font-medium">
              Don't worry about perfect English. Most interviewers in TCS/Zoho value your coding logic and problem-solving skills more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceCoach;
