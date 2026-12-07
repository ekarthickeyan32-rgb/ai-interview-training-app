import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, Layout, Settings, Bell, Database, TrendingUp, Sliders } from 'lucide-react';

const AdminPanel = () => {
  const [difficulty, setDifficulty] = useState(50);
  
  return (
    <div className="p-10 space-y-10 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Admin Control Center</h1>
          <p className="text-slate-500 font-medium">Manage questions, roles, and AI behaviors.</p>
        </div>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">
          <Plus className="w-5 h-5" /> Add New Job Role
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-blue-600">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Subscriptions</p>
          <p className="text-3xl font-black text-slate-900">₹84,200</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-emerald-500">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Learners</p>
          <p className="text-3xl font-black text-slate-900">12,450</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-amber-500">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">AI Mock Pass Rate</p>
          <p className="text-3xl font-black text-slate-900">62%</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-slate-900">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">New Signups (24h)</p>
          <p className="text-3xl font-black text-slate-900">+458</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Question Management */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card sm:p-4">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="font-black text-slate-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-600" /> Question Sets Manager
              </h3>
              <button className="text-blue-600 font-bold text-xs hover:underline">View All</button>
            </div>
            <div className="p-6 space-y-4">
              {['TCS NQT Prep', 'Zoho Software Engineer', 'Generic BPO Support', 'Infosys HR Rounds'].map((set, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400"><Layout className="w-5 h-5" /></div>
                    <span className="font-bold text-slate-700">{set}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">45 Questions</span>
                    <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors"><Settings className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI & System Control */}
        <div className="space-y-8">
          <div className="glass-card p-8 space-y-8">
            <h3 className="font-black text-slate-900 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-blue-600" /> AI Difficulty Control
            </h3>
            <div className="space-y-4">
              <input 
                type="range" 
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              />
              <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>Easy</span>
                <span className="text-blue-600">Current: {difficulty}%</span>
                <span>Expert</span>
              </div>
              <p className="text-xs text-slate-400 font-medium italic">
                (Adjusts AI follow-up question depth and grading strictness)
              </p>
            </div>
          </div>

          <div className="glass-card p-8 space-y-6">
            <h3 className="font-black text-slate-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" /> Push Notification
            </h3>
            <textarea 
              placeholder="Enter message for all users..."
              className="w-full h-24 bg-slate-50 rounded-2xl p-4 border-none text-sm font-medium focus:ring-2 focus:ring-blue-600"
            />
            <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-black transition-all shadow-xl shadow-slate-200">
              Send Global Alert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
