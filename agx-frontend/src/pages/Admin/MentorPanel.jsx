import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, CheckCircle, XCircle, Edit3, MessageCircle, UserPlus, Clock } from 'lucide-react';

const MentorPanel = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const pendingReviews = [
    { id: '1', user: 'Karthick', sector: 'IT Pro', skill: 'Junior Mentorship', reason: 'Mentioned teaching interns in interview transcript.' },
    { id: '2', user: 'Logu', sector: 'Blue-collar', skill: 'Safety Compliance', reason: 'Detailed explanation of forklift safety protocols.' }
  ];

  return (
    <div className="p-8 lg:p-14 max-w-6xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Mentor Control Hub</h1>
          <p className="text-slate-500 font-medium">Verify AI suggestions and guide users with human expertise.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl">
           <button className="px-6 py-2 rounded-xl font-bold text-xs bg-white shadow-sm text-blue-600">Pending</button>
           <button className="px-6 py-2 rounded-xl font-bold text-xs text-slate-400">Approved</button>
           <button className="px-6 py-2 rounded-xl font-bold text-xs text-slate-400">Rejected</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {pendingReviews.map((rev, i) => (
          <div key={i} className="glass-card p-10 space-y-8 group transition-all">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black">
                     {rev.user.charAt(0)}
                  </div>
                  <div>
                     <h4 className="font-black text-slate-900">{rev.user}</h4>
                     <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded tracking-widest">{rev.sector}</span>
                  </div>
               </div>
               <div className="flex items-center gap-2 text-amber-500 font-black text-[10px] uppercase tracking-widest">
                  <Clock className="w-4 h-4" /> 4h Remaining
               </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-3xl space-y-4">
               <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                  <FileText className="w-4 h-4" /> AI Suggestion
               </p>
               <h3 className="text-xl font-black text-slate-800 italic">"Add '{rev.skill}' to Professional Skills section."</h3>
               <p className="text-xs text-slate-400 font-medium leading-relaxed">AI Reason: {rev.reason}</p>
            </div>

            <div className="flex gap-4">
               <button className="flex-1 py-4 bg-emerald-500 text-white rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-emerald-600 shadow-xl shadow-emerald-500/10">
                  <CheckCircle className="w-4 h-4"/> Approve
               </button>
               <button className="flex-1 py-4 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:border-blue-600">
                  <Edit3 className="w-4 h-4"/> Edit Wording
               </button>
               <button className="flex-1 py-4 bg-white border-2 border-slate-100 text-red-500 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:border-red-500">
                  <XCircle className="w-4 h-4"/> Reject
               </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-10 bg-blue-600 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="space-y-4">
            <h3 className="text-3xl font-black tracking-tighter">Integrity Check</h3>
            <p className="text-blue-100 font-medium max-w-sm">Help users present their true strengths without exaggeration. Your validation is their trust badge.</p>
         </div>
         <div className="flex flex-col gap-4">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-xs">Mentor Guidelines</button>
            <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs">Activity Logs</button>
         </div>
      </div>
    </div>
  );
};

export default MentorPanel;
