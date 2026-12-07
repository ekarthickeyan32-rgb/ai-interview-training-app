import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, ShieldCheck, Mail, Bell, Wand2, Calendar, FileText, Check, ChevronRight } from 'lucide-react';

const ControlCenter = () => {
  const [controls, setControls] = useState({
    autoInterview: true,
    autoFeedback: true,
    autoMentor: false,
    autoResume: false,
    emailNotify: true,
    lockResume: true
  });

  const toggle = (key) => setControls({...controls, [key]: !controls[key]});

  const sections = [
    {
      title: 'Interview Automation',
      icon: Calendar,
      items: [
        { key: 'autoInterview', label: 'Auto interview scheduling', desc: 'Automatically set tasks based on progress.' },
        { key: 'autoFeedback', label: 'Auto AI feedback', desc: 'Generate reports immediately after interview.' }
      ]
    },
    {
      title: 'Resume & Mentor Automation',
      icon: Wand2,
      items: [
        { key: 'autoMentor', label: 'Auto mentor review', desc: 'Send detected traits for mentor approval.' },
        { key: 'autoResume', label: 'Auto resume suggestions', desc: 'Show smart resume advice after analysis.' }
      ]
    },
    {
      title: 'Notification & Security',
      icon: ShieldCheck,
      items: [
        { key: 'emailNotify', label: 'Auto email notifications', desc: 'Send PDF resume and reports to your email.' },
        { key: 'lockResume', label: 'Lock resume changes', desc: 'Prevent accidental edits to finalized resume.' }
      ]
    }
  ];

  return (
    <div className="p-8 lg:p-14 max-w-5xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic">My Control Center</h1>
        <p className="text-slate-500 font-medium text-lg">You are in full control of how AI manages your career preparation.</p>
      </div>

      <div className="space-y-10">
        {sections.map((section, si) => (
          <div key={si} className="space-y-6">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <section.icon className="w-4 h-4" /> {section.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.items.map((item, ii) => (
                <div 
                  key={ii} 
                  onClick={() => toggle(item.key)}
                  className={`p-8 rounded-[3rem] border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 ${controls[item.key] ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                >
                  <div className="flex justify-between items-start">
                     <h4 className="font-black text-slate-900 leading-tight">{item.label}</h4>
                     <div className={`w-10 h-6 rounded-full relative transition-all ${controls[item.key] ? 'bg-blue-600' : 'bg-slate-200'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${controls[item.key] ? 'left-5' : 'left-1'}`} />
                     </div>
                  </div>
                  <p className="text-xs text-slate-400 font-medium italic">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-10 bg-slate-900 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="space-y-2">
            <h3 className="text-2xl font-black">Ready with these settings?</h3>
            <p className="text-slate-400 font-medium">Your interview experience will be customized immediately.</p>
         </div>
         <button className="px-12 py-5 bg-blue-600 text-white rounded-3xl font-black text-xs hover:bg-blue-700 shadow-2xl shadow-blue-500/20">
            Save All Preferences
         </button>
      </div>
    </div>
  );
};

export default ControlCenter;
