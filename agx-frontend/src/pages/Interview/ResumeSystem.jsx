import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileEdit, FilePlus, Upload, Wand2, Mail, Save, Download, Lock, CheckCircle } from 'lucide-react';

const ResumeHome = ({ onSelect }) => {
  const options = [
    { id: 'upload', title: 'Upload Existing Resume', icon: Upload, price: '₹299' },
    { id: 'edit', title: 'Edit My Resume with AI', icon: Wander, price: '₹299' },
    { id: 'create', title: 'Create New from Scratch', icon: FilePlus, price: '₹499' }
  ];

  return (
    <div className="p-10 max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">AI Resume Master</h1>
        <p className="text-slate-500 font-medium">Build an ATS-friendly resume that passes global standards.</p>
        <div className="inline-block px-4 py-2 bg-amber-50 rounded-full border border-amber-100 text-[10px] font-black uppercase text-amber-600 tracking-widest">
          ⚠️ Note: Major AI edits are one-time use after payment
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {options.map(opt => (
          <div key={opt.id} className="glass-card p-10 flex flex-col items-center text-center space-y-6 group hover:border-blue-600 transition-all cursor-pointer">
            <div className="p-6 bg-slate-50 rounded-3xl group-hover:bg-blue-600 group-hover:text-white transition-all">
               <opt.icon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-black text-slate-900">{opt.title}</h3>
              <p className="text-[10px] font-black text-blue-600 mt-2 uppercase tracking-widest">{opt.price}</p>
            </div>
            <button onClick={() => onSelect(opt.id)} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs">Choose</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ResumeEditor = ({ aiEditUsed }) => {
  const [sections, setSections] = useState({
    summary: 'Experienced warehouse operations professional...',
    experience: 'Worked at Local Logistics since 2021.'
  });

  return (
    <div className="p-8 lg:p-14 max-w-5xl mx-auto bg-white min-h-screen space-y-12">
      <div className="flex justify-between items-center border-b pb-8">
        <h2 className="text-2xl font-black tracking-tighter uppercase">Resume Editor</h2>
        <div className="flex gap-4">
           <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold text-xs shadow-xl"><Save className="w-4 h-4"/> Save Draft</button>
           <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-xs shadow-xl"><Download className="w-4 h-4"/> Download PDF</button>
        </div>
      </div>

      <div className="space-y-10">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
             <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Professional Summary</label>
             <button 
                disabled={aiEditUsed}
                className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full transition-all ${aiEditUsed ? 'bg-slate-100 text-slate-300' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white'}`}
             >
                <Wand2 className="w-3 h-3"/> {aiEditUsed ? 'AI Used' : 'Improve with AI'}
             </button>
          </div>
          <textarea 
            className="w-full h-32 p-6 bg-slate-50 rounded-[2rem] border-none font-medium text-slate-600 italic" 
            value={sections.summary}
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
             <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Experience</label>
             <button 
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all"
             >
                <Wand2 className="w-3 h-3"/> Improve with AI
             </button>
          </div>
          <textarea 
            className="w-full h-40 p-6 bg-slate-50 rounded-[2rem] border-none font-medium text-slate-600 italic" 
            value={sections.experience}
          />
        </div>
      </div>

      <div className="p-8 bg-blue-50 border-2 border-blue-100 rounded-[3rem] flex items-center justify-between gap-6">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm"><Mail className="w-6 h-6"/></div>
            <div>
               <h4 className="font-black text-slate-900">Email Delivery Ready</h4>
               <p className="text-xs text-slate-500 font-medium italic">We will send a PDF copy to your inbox immediately after finalizing.</p>
            </div>
         </div>
         <CheckCircle className="w-8 h-8 text-emerald-500" />
      </div>
    </div>
  );
};

export { ResumeHome, ResumeEditor };
