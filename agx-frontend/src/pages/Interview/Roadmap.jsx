import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, PlayCircle, BookOpen, FileSearch, Code2, Users, Trophy } from 'lucide-react';

const Roadmap = ({ roadmapData }) => {
  const steps = roadmapData?.days || [
    { day: 1, title: 'Interview Basics', tasks: ['Loading...'], status: 'current' },
  ];

  return (
    <div className="min-h-screen bg-white p-8 max-w-4xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8">
        <div>
          <span className="text-blue-600 font-black text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">AI Generated Path</span>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mt-4">
            Hello, {userData?.name || 'Candidate'}!
          </h1>
          <p className="text-slate-500 font-medium text-lg mt-2">
            Your {userData?.jobRole} roadmap is ready for a 7-day sprint.
          </p>
        </div>
        <div className="bg-slate-900 text-white px-6 py-4 rounded-3xl text-center shadow-xl">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Estimated Completion</p>
          <p className="text-xl font-bold">April 18, 2026</p>
        </div>
      </div>

      <div className="space-y-6 relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-slate-100 -z-10" />

        {steps.map((step, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`group flex gap-8 p-6 rounded-3xl transition-all cursor-pointer ${step.isCompleted ? 'bg-slate-50' : 'bg-blue-50 border border-blue-100 shadow-sm'}`}
          >
            <div className="relative">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${!step.isCompleted ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border-2 border-slate-100 text-slate-400'}`}>
                {step.isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-black uppercase tracking-widest ${!step.isCompleted ? 'text-blue-600' : 'text-slate-400'}`}>
                  DAY {step.day}
                </span>
                {!step.isCompleted && (
                  <span className="bg-blue-600 text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Active</span>
                )}
              </div>
              <h3 className="text-xl font-black text-slate-900 mt-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                {step.title}
              </h3>
              <div className="mt-2 space-y-1">
                {step.tasks?.map((task, i) => (
                  <p key={i} className="text-slate-500 font-medium text-sm flex items-start gap-2">
                    <span className="w-1 h-1 bg-slate-300 rounded-full mt-2" /> {task}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              {!step.isCompleted ? (
                <button className="bg-slate-900 text-white px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 hover:bg-black transition-all">
                  <PlayCircle className="w-4 h-4" /> Start
                </button>
              ) : (
                <CheckCircle2 className="text-emerald-500 w-6 h-6" />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 sm:p-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-black tracking-tighter leading-tight">Master your interview <br /> skills in 7 days.</h2>
          <p className="text-blue-200 font-medium opacity-80">Stick to the plan and boost your success rate by 85%.</p>
        </div>
        <div className="flex -space-x-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-14 h-14 rounded-full border-4 border-slate-900 bg-slate-800 overflow-hidden shadow-2xl">
              <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
            </div>
          ))}
          <div className="w-14 h-14 rounded-full border-4 border-slate-900 bg-blue-600 flex items-center justify-center text-xs font-bold shadow-2xl">
            +2k
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
