import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Type, Clock, Star, RefreshCw, ChevronRight } from 'lucide-react';

const PracticeQuestion = ({ questionText, onComplete }) => {
  const [inputType, setInputType] = useState('voice'); // 'voice' or 'text'
  const [isDone, setIsDone] = useState(false);
  
  const stats = [
    { label: 'Clarity', val: 4 },
    { label: 'Confidence', val: 3 },
    { label: 'Grammar', val: 5 }
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-black text-slate-400 uppercase tracking-widest">Practice Mode</h1>
        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-slate-500 font-bold text-xs">
          <Clock className="w-4 h-4" /> 01:24
        </div>
      </div>

      <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-blue-600/5 relative overflow-hidden border-2 border-slate-50">
        <div className="absolute top-0 right-0 p-8 opacity-5"><RefreshCw className="w-20 h-20" /></div>
        <h2 className="text-3xl font-black text-slate-900 leading-tight">
          "{questionText || 'Briefly describe your final year project and your role in it.'}"
        </h2>
      </div>

      <div className="space-y-6">
        <div className="flex bg-slate-100 p-2 rounded-2xl w-fit mx-auto">
          <button 
            onClick={() => setInputType('voice')}
            className={`px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${inputType === 'voice' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
          >
            <Mic className="w-4 h-4" /> Voice
          </button>
          <button 
            onClick={() => setInputType('text')}
            className={`px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${inputType === 'text' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
          >
            <Type className="w-4 h-4" /> Text
          </button>
        </div>

        {inputType === 'voice' ? (
          <div className="flex justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-600/20"
            >
              <Mic className="w-10 h-10" />
            </motion.button>
          </div>
        ) : (
          <textarea 
            className="w-full h-40 bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 text-slate-600 font-medium focus:ring-4 focus:ring-blue-50 focus:border-blue-600 transition-all"
            placeholder="Type your answer here..."
          />
        )}
      </div>

      {!isDone ? (
        <button 
          onClick={() => setIsDone(true)}
          className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-black transition-all"
        >
          Evaluate Answer <ChevronRight className="w-5 h-5" />
        </button>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-10 bg-blue-600 rounded-[3rem] text-white space-y-8"
        >
          <div className="flex items-center gap-3">
             <Star className="w-6 h-6 text-amber-400 fill-current" />
             <h3 className="text-xl font-black uppercase tracking-tight text-white">AI Feedback</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="bg-white/10 p-4 rounded-2xl flex flex-col items-center">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">{s.label}</span>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className={`w-3 h-3 ${idx < s.val ? 'fill-current' : 'opacity-20'}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm font-medium leading-relaxed italic opacity-90 text-center">
            "Your explanation of technical terms is strong, but try to speak a bit slower for better clarity."
          </p>
          <button 
            onClick={onComplete}
            className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black text-sm"
          >
            Continue to Next Question
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default PracticeQuestion;
