import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, MessageSquare, AlertCircle, TrendingDown, HelpCircle, UserCheck } from 'lucide-react';

const ProblemBreakdown = ({ onFixPlan }) => {
  const problems = [
    { id: 'Knowledge', icon: AlertCircle, color: 'bg-red-50 text-red-600', bColor: 'border-red-100', status: 'Issue Detected', msg: 'Concept clarity missing in German factory rules.' },
    { id: 'Communication', icon: MessageSquare, color: 'bg-orange-50 text-orange-600', bColor: 'border-orange-100', status: 'Needs Work', msg: 'Frequent pauses (umm, ahh) disrupting the flow.' },
    { id: 'Attitude', icon: TrendingDown, color: 'bg-amber-50 text-amber-600', bColor: 'border-amber-100', status: 'Low Confidence', msg: 'Eye contact dropped during difficult questions.' },
    { id: 'Culture', icon: ShieldAlert, color: 'bg-blue-50 text-blue-600', bColor: 'border-blue-100', status: 'Mismatch', msg: 'Greeting style too formal for a UK startup role.' }
  ];

  return (
    <div className="p-8 lg:p-14 max-w-5xl mx-auto space-y-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b pb-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 font-black text-[10px] uppercase tracking-widest italic">
            <UserCheck className="w-3 h-3" /> Professional Audit
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Problem Map</h1>
          <p className="text-slate-500 font-medium text-lg">Detailed breakdown of why the AI rejected your application.</p>
        </div>
        <div className="text-center p-6 bg-red-600 text-white rounded-[2.5rem] shadow-2xl">
          <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">Result</p>
          <p className="text-3xl font-black italic">REJECTED</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {problems.map((p, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-8 rounded-[3rem] border-2 bg-white flex flex-col justify-between space-y-6 group hover:shadow-2xl hover:shadow-slate-200 transition-all ${p.bColor}`}
          >
            <div className="flex items-center justify-between">
              <div className={`p-4 rounded-2xl ${p.color}`}><p.icon className="w-6 h-6" /></div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${p.color}`}>{p.status}</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-2">{p.id} Issues</h3>
              <p className="text-sm font-medium text-slate-500 leading-relaxed">{p.msg}</p>
            </div>
            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600 opacity-0 group-hover:opacity-100 transition-all">
              <HelpCircle className="w-3 h-3" /> Detailed Root Cause
            </button>
          </motion.div>
        ))}
      </div>

      <div className="p-12 bg-slate-900 rounded-[4rem] text-white flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20" />
        <div className="flex-1 space-y-6 relative z-10 text-center md:text-left">
           <h2 className="text-4xl font-black tracking-tighter leading-tight">Ready to fix <br /> these issues?</h2>
           <p className="text-slate-400 font-medium">AI has generated a personalized fix plan based on these 4 problem layers.</p>
        </div>
        <button 
          onClick={onFixPlan}
          className="relative z-10 px-12 py-6 bg-blue-600 text-white rounded-3xl font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20"
        >
          View My Fix Plan
        </button>
      </div>
    </div>
  );
};

export default ProblemBreakdown;
