import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, PlusCircle, LayoutList, CheckCircle2, Info, ArrowRight, Lightbulb } from 'lucide-react';

const InterviewInsights = ({ insights }) => {
  const [activeTab, setActiveTab] = useState('strengths');

  return (
    <div className="p-8 lg:p-14 max-w-5xl mx-auto space-y-12 pb-24">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-black text-[10px] uppercase tracking-widest">
          <Sparkles className="w-4 h-4" /> AI Special Observation
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Personal Mentor Insights</h1>
        <p className="text-slate-500 font-medium">AI noticed things about you that even you might have missed.</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-3xl w-fit">
        {['strengths', 'suggestions'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-blue-600 shadow-xl' : 'text-slate-400'}`}
          >
            {tab === 'strengths' ? 'Hidden Strengths' : 'Resume Suggestions'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'strengths' ? (
          <motion.div key="strengths" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Ownership Mindset', desc: 'பயனர் தான் பொறுப்பேற்று வேலையைச் செய்ததாகக் குறிப்பிடுகிறார்.', icon: Star },
              { title: 'Problem-Solving Nature', desc: 'சிக்கலான நேரங்களில் தீர்வுகளை முன்மொழியும் குணம் தெரிகிறது.', icon: Lightbulb }
            ].map((s, i) => (
              <div key={i} className="glass-card p-10 space-y-4 relative group hover:border-blue-600 transition-all">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-500 font-medium italic opacity-80 leading-relaxed">"{s.desc}"</p>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div key="suggestions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="p-10 bg-slate-900 rounded-[3rem] text-white border-b-4 border-b-blue-600 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12"><LayoutList className="w-32 h-32"/></div>
               <div className="space-y-6 relative z-10">
                  <h3 className="text-2xl font-black flex items-center gap-3"><Sparkles className="w-6 h-6 text-blue-400" /> Career Coach Advice</h3>
                  <p className="text-slate-300 font-medium leading-relaxed italic">
                    "இன்டர்வியூவில் நீங்கள் சொல்லியிருந்த ஒரு விஷயம்: 'ஜூனியர்களுக்கு வேலைகளைக் கற்றுக் கொடுத்தேன்'. இது ஒரு சிறந்த **Leadership** திறமை. ஆனால் இது உங்கள் ரெஸ்யூமில் இல்லை."
                  </p>
                  
                  <div className="bg-white/10 p-8 rounded-3xl space-y-4 border border-white/5">
                     <p className="text-[10px] font-black uppercase text-blue-300 tracking-widest">Proposed Addition:</p>
                     <p className="text-sm font-bold opacity-90 italic">"Demonstrated leadership by mentoring junior staff on operational procedures and safety compliance."</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                     <button className="flex-1 py-4 bg-white text-slate-900 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-slate-100 transition-all">
                        <PlusCircle className="w-4 h-4"/> Add to Resume
                     </button>
                     <button className="flex-1 py-4 bg-white/10 text-white rounded-2xl font-black text-xs border border-white/10 hover:bg-white/20 transition-all">
                        Skip / Ignore
                     </button>
                  </div>
               </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-blue-50 border-2 border-blue-100 rounded-3xl">
               <Info className="w-6 h-6 text-blue-600 flex-shrink-0" />
               <p className="text-[10px] font-black uppercase tracking-tight text-blue-800 leading-relaxed">
                  Note: Updating your resume will help synchronize your future mock interviews with your new skills.
               </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InterviewInsights;
