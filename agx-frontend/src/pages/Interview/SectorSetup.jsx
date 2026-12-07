import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Construction, Globe, Building2, ChevronRight, Check } from 'lucide-react';

const SectorSetup = ({ onComplete }) => {
  const [setup, setSetup] = useState({
    userType: 'Student', // Student, IT Pro, Blue-collar
    sector: '',
    targetCountry: 'India',
    companyType: 'MNC'
  });

  const sectors = {
    'Student': ['IT / Software', 'Core Engineering', 'Arts & Science', 'MBA / HR', 'Diploma / ITI'],
    'IT Professional': ['Software Developer', 'Tester', 'DevOps', 'Data / AI', 'Support / BPO'],
    'Blue-collar': ['Construction', 'Manufacturing', 'Electrician', 'Plumber', 'Warehouse', 'Logistics']
  };

  const countries = ['India', 'UAE', 'Saudi', 'Singapore', 'Germany', 'USA', 'Japan'];
  const companies = ['Startup', 'MNC', 'Government', 'Overseas Agency'];

  return (
    <div className="min-h-screen bg-white p-6 md:p-12 max-w-4xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Sector Setup</h1>
        <p className="text-slate-500 font-medium">Customize the AI to match your exact job target.</p>
      </div>

      <div className="space-y-10">
        {/* User Type Selection */}
        <section className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Who are you?</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { id: 'Student', icon: GraduationCap },
              { id: 'IT Professional', icon: Briefcase },
              { id: 'Blue-collar', icon: Construction }
            ].map(type => (
              <button 
                key={type.id}
                onClick={() => setSetup({...setup, userType: type.id, sector: ''})}
                className={`p-6 rounded-[2rem] border-2 flex flex-col items-center gap-4 transition-all ${setup.userType === type.id ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <type.icon className="w-8 h-8" />
                <span className="font-bold text-sm">{type.id}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Dynamic Sector Selection */}
        <section className="space-y-4">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Industry / Sector</label>
          <div className="flex flex-wrap gap-2">
            {sectors[setup.userType].map(s => (
              <button 
                key={s}
                onClick={() => setSetup({...setup, sector: s})}
                className={`px-6 py-3 rounded-xl border-2 font-bold text-xs transition-all ${setup.sector === s ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-50 hover:border-slate-100 text-slate-400'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        {/* Country & Company */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <section className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2"><Globe className="w-3 h-3"/> Target Country</label>
            <select 
              className="w-full p-5 bg-slate-50 rounded-2xl border-none font-bold appearance-none"
              value={setup.targetCountry} onChange={(e) => setSetup({...setup, targetCountry: e.target.value})}
            >
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </section>
          <section className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2"><Building2 className="w-3 h-3"/> Company Type</label>
            <select 
              className="w-full p-5 bg-slate-50 rounded-2xl border-none font-bold appearance-none"
              value={setup.companyType} onChange={(e) => setSetup({...setup, companyType: e.target.value})}
            >
              {companies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </section>
        </div>
      </div>

      <button 
        onClick={() => onComplete(setup)}
        className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xl flex items-center justify-center gap-4 hover:bg-black transition-all shadow-2xl"
      >
        Save & Start Daily Training <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};

export default SectorSetup;
