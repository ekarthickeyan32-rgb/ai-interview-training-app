import React from 'react';
import { motion } from 'framer-motion';
import { Languages, Globe, ChevronRight } from 'lucide-react';

const SplashScreen = ({ onLanguageSelect }) => {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white text-center">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-32 h-32 bg-blue-600 rounded-[2.5rem] flex items-center justify-center mb-10 shadow-2xl shadow-blue-600/20"
      >
        <span className="text-6xl font-black">A</span>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-4xl font-black tracking-tighter mb-4">AI Interview Trainer</h1>
        <p className="text-slate-400 font-medium text-lg italic mb-12">
          "AI-powered Interview Training – Speak with Confidence"
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-sm space-y-4"
      >
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">Select Your Language</p>
        
        {['Tamil', 'English', 'Tanglish (Tamil + English)'].map((lang) => (
          <button
            key={lang}
            onClick={() => onLanguageSelect(lang)}
            className="w-full p-5 rounded-3xl bg-slate-800 border border-slate-700 font-bold hover:bg-blue-600 hover:border-blue-500 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-700 group-hover:bg-blue-500 rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              {lang}
            </div>
            <ChevronRight className="w-5 h-5 opacity-40" />
          </button>
        ))}
      </motion.div>
    </div>
  );
};

export default SplashScreen;
