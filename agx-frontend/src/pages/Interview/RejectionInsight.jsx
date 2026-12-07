import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, MessageSquare, Lightbulb, Target, ShieldAlert } from 'lucide-react';

const RejectionInsight = ({ reasons, thoughts }) => {
  return (
    <div className="p-8 lg:p-12 max-w-4xl mx-auto space-y-12">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-600 font-black text-[10px] uppercase tracking-widest">
          <ShieldAlert className="w-4 h-4" /> Crucial Analysis
        </div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic">Why you got rejected</h1>
        <p className="text-slate-500 font-medium text-lg">AI simulated the interviewer's hidden thoughts during your session.</p>
      </div>

      <div className="space-y-8">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Red Flags Detected</h3>
        <div className="grid gap-4">
          {reasons && reasons.map((reason, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-6 bg-red-50 border-l-4 border-red-500 rounded-r-3xl flex items-start gap-4"
            >
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
              <p className="font-bold text-red-900 leading-relaxed">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="p-10 bg-slate-900 rounded-[3rem] text-white space-y-6">
        <h3 className="text-xl font-black flex items-center gap-3">
          <MessageSquare className="w-6 h-6 text-blue-400" /> Interviewer’s Internal Thoughts
        </h3>
        <p className="text-slate-300 font-medium leading-relaxed italic">
          "{thoughts || 'The candidate has strong technical knowledge but seemed very hesitant when asked about project ownership. In a fast-paced environment, this lack of confidence is a major risk.'}"
        </p>
      </div>

      <div className="bg-blue-600 rounded-[3rem] p-10 text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl">
         <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
            <Lightbulb className="w-10 h-10 text-white" />
         </div>
         <div className="flex-1 space-y-2">
            <h4 className="text-2xl font-black tracking-tight">The Fix Plan</h4>
            <p className="text-blue-100 opacity-80 font-medium">Practice your 'Ownership' stories using the STAR method. Shift focus from 'We' to 'I' in project explanations.</p>
         </div>
         <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-sm whitespace-nowrap">
            Practice Now
          </button>
      </div>
    </div>
  );
};

export default RejectionInsight;
