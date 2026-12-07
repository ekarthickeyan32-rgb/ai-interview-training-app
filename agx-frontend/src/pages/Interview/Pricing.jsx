import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Award, Star, ShieldCheck, Mail, ShieldAlert } from 'lucide-react';

const Pricing = ({ onSelectPlan, country = 'India' }) => {
  const currency = country === 'India' ? '₹' : '$';
  const gateway = country === 'India' ? 'Razorpay' : 'Stripe';
  const plans = [
    {
      name: 'Starter',
      price: '199',
      desc: 'Perfect for freshers starting their journey.',
      features: ['Basic Question Sets', '2 AI Voice Interviews', 'Daily Confidence Tasks', 'Community Support'],
      highlight: false,
      icon: Zap
    },
    {
      name: 'Pro',
      price: '399',
      desc: 'Most popular for serious job seekers.',
      features: ['Unlimited AI Mock Interviews', '🎥 Real Face-to-Face Mode', '💬 Mentor Text Chat', 'AI Resume Review', 'Priority Support'],
      highlight: true,
      icon: Star
    },
    {
      name: 'Elite',
      price: '599',
      desc: 'Advanced training for high-paying roles.',
      features: ['Everything in Pro', 'Verified Certificate', '1-on-1 AI Mentorship', 'Job Referral Network', 'Mock Interview with Experts'],
      highlight: false,
      icon: Award
    }
  ];

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Small Investment, <br /> <span className="text-blue-600">Big Career.</span></h1>
        <p className="text-slate-500 font-medium max-w-xl mx-auto">Choose a plan that fits your ambition. Get access to premium AI features and crack your interview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className={`p-10 rounded-[3rem] border-2 flex flex-col relative overflow-hidden transition-all ${plan.highlight ? 'border-blue-600 bg-white shadow-2xl shadow-blue-600/10' : 'border-slate-100 bg-slate-50'}`}
          >
            {plan.highlight && (
              <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-6 py-2 rounded-bl-2xl uppercase tracking-widest">
                Most Popular
              </div>
            )}
            
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${plan.highlight ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-slate-400 border border-slate-100'}`}>
              <plan.icon className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 mb-2">{plan.name}</h3>
            <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">{plan.desc}</p>
            
            <div className="mb-10 flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 leading-none italic">{currency}{plan.price}</span>
              <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">/ lifetime</span>
            </div>

            <div className="space-y-4 flex-1">
              {plan.features.map((feature, fidx) => (
                <div key={fidx} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-blue-50 text-blue-600' : 'bg-slate-200 text-slate-400'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-sm font-bold text-slate-600">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => onSelectPlan(plan)}
              className={`w-full py-4 mt-12 rounded-2xl font-black text-sm transition-all shadow-xl ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20' : 'bg-slate-900 text-white hover:bg-black shadow-slate-200'}`}
            >
              Choose {plan.name}
            </button>
            <p className="mt-4 text-[10px] text-center font-bold text-slate-400">Try demo before upgrading. No refunds.</p>
          </motion.div>
        ))}
      </div>

      <div className="max-w-xl mx-auto p-10 bg-slate-50 rounded-3xl space-y-6">
        <h4 className="font-black text-slate-900 text-center">Confirm Your Purchase</h4>
        <div className="space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600" />
            <span className="text-xs font-medium text-slate-600">I have tried the demo and I am satisfied with the AI performance.</span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600" />
            <span className="text-xs font-medium text-slate-600">I understand that there are **No Refunds** after payment.</span>
          </label>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-10 bg-slate-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="flex items-center gap-2 text-emerald-400 font-black text-[10px] uppercase tracking-widest justify-center md:justify-start">
            <ShieldCheck className="w-4 h-4" /> Secure Payment
          </div>
          <h2 className="text-3xl font-black tracking-tighter">100% Satisfaction Guarantee.</h2>
          <p className="text-slate-400 font-medium">Not satisfied with your growth after 7 days? Get your money back, no questions asked.</p>
        </div>
        <img src={country === 'India' ? "https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" : "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Stripe_Logo%2C_revised_2016.svg/2560px-Stripe_Logo%2C_revised_2016.svg.png"} alt={gateway} className="h-10 opacity-80 invert brightness-0" />
      </div>

      <div className="max-w-4xl mx-auto py-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left opacity-60">
        <div className="space-y-2">
           <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Merchant</p>
           <p className="font-bold text-slate-900">AGX Experience System</p>
        </div>
        <div className="space-y-2">
           <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Support</p>
           <p className="font-bold text-slate-900 underline">support@agx.ai</p>
        </div>
        <div className="space-y-2">
           <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Policies</p>
           <p className="font-bold text-slate-900 underline cursor-pointer">Refund Policy • Terms</p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
