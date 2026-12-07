import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Shield, Zap, Star, ChevronRight, Play, CheckCircle } from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="bg-white font-sans overflow-hidden">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-10 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">A</div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">AI Trainer</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-500 uppercase tracking-widest">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#demo" className="hover:text-blue-600 transition-colors">Demo</a>
          <a href="#blog" className="hover:text-blue-600 transition-colors">Blog</a>
        </div>
        <button 
          onClick={onGetStarted}
          className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-xl shadow-slate-200"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-40 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-black text-[10px] uppercase tracking-widest ring-1 ring-blue-100">
            <Rocket className="w-3 h-3" /> Step into your dream career
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9]">
            Master Interviews <br /> <span className="text-blue-600">With AI Power.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-500 text-lg font-medium leading-relaxed">
            Personalized roadmaps, real-time AI mock interviews, and confidence coaching tailored for rural and city dreamers alike.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <button 
              onClick={onGetStarted}
              className="group px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xl flex items-center gap-3 hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20"
            >
              Get Started Free <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center gap-3 text-slate-900 font-black text-lg hover:underline underline-offset-8">
              <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center">
                <Play className="w-5 h-5 fill-current" />
              </div>
              Watch Demo
            </button>
          </div>
        </motion.div>

        {/* Hero Background Elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px] -z-10" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] -z-10" />
      </section>

      {/* Stats/Social Proof */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Active Users', val: '50k+' },
            { label: 'Success Rate', val: '89%' },
            { label: 'Mock Sessions', val: '1.2M' },
            { label: 'Placement Partners', val: '400+' }
          ].map((s, i) => (
            <div key={i} className="space-y-1">
              <p className="text-4xl font-black text-slate-900">{s.val}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-10 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Everything you need to crack any interview.</h2>
          <p className="text-slate-500 font-medium">Built with cutting-edge AI for the modern candidate.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Confidence Coach', desc: 'Daily speaking tasks to remove your interview fear.', icon: Star, color: 'text-amber-500 bg-amber-50' },
            { title: 'Bilingual Support', desc: 'Practice in Tamil, English, or both (Tanglish).', icon: Zap, color: 'text-blue-600 bg-blue-50' },
            { title: 'Company Mockups', desc: 'Specific drills for TCS, Zoho, Infosys, and more.', icon: Shield, color: 'text-emerald-600 bg-emerald-50' }
          ].map((f, i) => (
            <div key={i} className="p-10 rounded-[3rem] border border-slate-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">{f.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed mb-6">{f.desc}</p>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-300 group-hover:text-blue-600 transition-colors">
                Learn more <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 pb-40">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20" />
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-tight">Ready to get hired?</h2>
          <p className="text-slate-400 font-medium max-w-xl mx-auto mb-12">
            Join thousands of successful candidates who used our AI system to crack their dream jobs.
          </p>
          <button 
            onClick={onGetStarted}
            className="px-12 py-5 bg-white text-slate-900 rounded-[2rem] font-black text-xl hover:shadow-2xl hover:shadow-white/20 transition-all"
          >
            Start Your Free Path
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t px-10 text-center">
        <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">
          © 2026 AI Interview Trainer • Built with Power
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
