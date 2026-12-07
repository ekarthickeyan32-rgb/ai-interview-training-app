import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileUp, Search, Wand2, AlertCircle, CheckCircle, Target, ArrowRight } from 'lucide-react';

const ResumeTrainer = () => {
  const [analyzing, setAnalyzing] = useState(false);

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">AI Resume Trainer</h1>
          <p className="text-slate-500 font-medium">Upload your resume and let AI prepare you for the questions.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs flex items-center gap-2 hover:bg-black transition-all shadow-xl">
            <FileUp className="w-4 h-4" /> Upload PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <button 
          onClick={() => setAnalyzing(true)}
          className="p-10 bg-white rounded-[2.5rem] border-2 border-slate-100 flex flex-col items-center text-center group hover:border-blue-600 transition-all shadow-sm"
        >
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">Analyze Resume</h3>
          <p className="text-slate-400 text-sm font-medium">Discover gaps and interview risks.</p>
        </button>

        <button className="p-10 bg-white rounded-[2.5rem] border-2 border-slate-100 flex flex-col items-center text-center group hover:border-emerald-500 transition-all shadow-sm">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all">
            <Wand2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">Improve My Resume</h3>
          <p className="text-slate-400 text-sm font-medium">Auto-optimize for ATS & Job Role.</p>
        </button>
      </div>

      {analyzing && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="glass-card p-10 space-y-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-red-500" /> Weak Points
            </h3>
            <ul className="space-y-4">
              {["Job gap in 2022 not explained", "Skills section lacks Cloud Tools", "Action verbs missing in bullet points"].map((w, i) => (
                <li key={i} className="flex gap-3 text-sm text-red-600 font-bold bg-red-50 p-4 rounded-2xl">
                   • {w}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-10 space-y-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-emerald-500" /> Strong Points
            </h3>
            <ul className="space-y-4">
              {["Consistent Education scores", "Project details are measurable", "Technical stack is relevant"].map((s, i) => (
                <li key={i} className="flex gap-3 text-sm text-emerald-600 font-bold bg-emerald-50 p-4 rounded-2xl">
                   • {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 glass-card p-10 bg-slate-900 text-white">
            <h3 className="text-xl font-black mb-8 flex items-center gap-3">
              <Target className="w-6 h-6 text-blue-400" /> Predicted Interview Questions
            </h3>
            <div className="grid gap-4">
              {[
                "Why was there a gap in your professional timeline during 2022?",
                "Can you elaborate on the measurability of your Final Year Project?",
                "How would you apply your Cloud Computing skills to our Zoho stack?"
              ].map((q, i) => (
                <div key={i} className="p-6 bg-slate-800 rounded-3xl flex items-center justify-between group cursor-pointer hover:bg-slate-700 transition-all">
                  <p className="font-bold text-slate-200">{q}</p>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ResumeTrainer;
