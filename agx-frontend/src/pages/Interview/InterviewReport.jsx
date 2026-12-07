import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, AlertCircle, CheckCircle2, RefreshCw, Share2 } from 'lucide-react';

const InterviewReport = ({ onRestart }) => {
  const scores = [
    { label: 'Confidence', value: 85, color: '#3b82f6' },
    { label: 'Technical', value: 72, color: '#10b981' },
    { label: 'Communication', value: 92, color: '#f59e0b' }
  ];

  return (
    <div className="min-h-screen bg-white p-8 lg:p-12 font-sans max-w-6xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b pb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
            <CheckCircle2 className="w-3 h-3" /> Interview Completed
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Your Performance Report</h1>
          <p className="text-slate-500 font-medium text-lg">Great job! Here is how you performed in the AI simulation.</p>
        </div>
        <div className="flex items-center gap-10 bg-slate-900 px-10 py-6 rounded-[2.5rem] text-white shadow-2xl">
          <div className="text-center">
            <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">Overall Status</p>
            <p className="text-2xl font-black text-emerald-400 uppercase tracking-tighter italic">READY</p>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">Avg Score</p>
            <p className="text-4xl font-black italic tracking-tighter">83%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {scores.map((score, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center space-y-4"
          >
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-200" />
                <motion.circle 
                  cx="64" cy="64" r="58" stroke={score.color} strokeWidth="8" fill="transparent" 
                  strokeDasharray="364.4"
                  initial={{ strokeDashoffset: 364.4 }}
                  animate={{ strokeDashoffset: 364.4 - (364.4 * score.value) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <span className="absolute text-2xl font-black italic" style={{ color: score.color }}>{score.value}%</span>
            </div>
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">{score.label} Score</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <Award className="w-6 h-6 text-blue-600" /> Key Strengths
          </h3>
          <div className="space-y-3">
            {["Excellent Eye Contact", "Structured Answers (STAR Method)", "Quick thinking on follow-ups"].map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="font-bold text-slate-700">{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-500" /> Areas to Improve
          </h3>
          <div className="space-y-3">
            {[ "Reduce filler words (um, ah)", "Elaborate more on technical projects", "Speak slightly slower"].map((w, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-red-50 rounded-2xl border border-red-100">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="font-bold text-slate-700">{w}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-10 bg-blue-600 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 sm:p-14">
        <div>
          <h2 className="text-4xl font-black tracking-tighter leading-tight">Ready for the <br /> Real Thing?</h2>
          <p className="mt-4 text-blue-100 font-medium opacity-80 max-w-sm">Use these insights to refine your answers. Our community is waiting for your success stories!</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <button 
            onClick={onRestart}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-2xl font-black shadow-xl hover:shadow-white/20 transition-all"
          >
            <RefreshCw className="w-5 h-5" /> Retake Interview
          </button>
          <button className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all">
            <Share2 className="w-5 h-5" /> Share Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewReport;
