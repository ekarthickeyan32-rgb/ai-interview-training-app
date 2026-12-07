import React from 'react';
import { motion } from 'framer-motion';
import { Play, PlayCircle, BookOpen, CheckCircle, Video, Mic } from 'lucide-react';

const LearningModule = ({ onPractice }) => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12">
      <div className="flex items-center gap-4 text-slate-900">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase">Introduction Mastery</h1>
          <p className="text-slate-500 font-medium">Module 1: Tell Me About Yourself</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-[3rem] aspect-video overflow-hidden shadow-2xl relative group cursor-pointer">
        <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=2000" alt="Video" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-blue-600 fill-current" />
          </div>
        </div>
        <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">AI Voice Enabled</span>
            <p className="text-white font-bold text-lg">Watch 2min Lesson</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Key Takeaways</h3>
          <div className="space-y-4">
            {[
              "Keep it under 90 seconds",
              "Mention Present, Past, and Future",
              "Highlight achievements, not just duties",
              "Show your passion for the role"
            ].map((p, i) => (
              <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <p className="font-bold text-slate-700 leading-relaxed text-sm">{p}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Example Answers</h3>
          <div className="space-y-4">
            <div className="p-6 bg-white rounded-3xl border-2 border-slate-100 space-y-4">
              <span className="text-[10px] bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-black uppercase tracking-widest">Fresher Sample</span>
              <p className="text-xs italic text-slate-500 leading-relaxed">"As a recent graduate in CS, I've developed a passion for full-stack... my final project was..."</p>
              <button className="flex items-center gap-2 text-blue-600 font-bold text-[10px] uppercase tracking-widest"> <PlayCircle className="w-4 h-4" /> Listen Voice</button>
            </div>
            <div className="p-6 bg-white rounded-3xl border-2 border-slate-100 space-y-4">
              <span className="text-[10px] bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full font-black uppercase tracking-widest">Experienced Sample</span>
              <p className="text-xs italic text-slate-500 leading-relaxed">"With 3 years at Zoho, I've managed several teams and optimized..."</p>
              <button className="flex items-center gap-2 text-emerald-600 font-bold text-[10px] uppercase tracking-widest"> <PlayCircle className="w-4 h-4" /> Listen Voice</button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8">
        <button 
          onClick={onPractice}
          className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black text-xl flex items-center justify-center gap-4 hover:shadow-2xl hover:shadow-blue-600/20 transition-all"
        >
          Practice This Now <Mic className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default LearningModule;
