import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, ChevronRight, Lock } from 'lucide-react';

const LoginSignup = ({ onLoginSuccess }) => {
  const [method, setMethod] = useState('phone'); // 'phone' or 'email'
  const [step, setStep] = useState(1); // 1: Input, 2: OTP

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-10"
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl mx-auto">A</div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Welcome Back</h1>
          <p className="text-slate-500 font-medium">Log in to continue your preparation.</p>
        </div>

        <div className="space-y-6">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setMethod('phone')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${method === 'phone' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
            >
              Phone
            </button>
            <button 
              onClick={() => setMethod('email')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${method === 'email' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
            >
              Email
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="input"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-4"
              >
                <div className="relative">
                  {method === 'phone' ? <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" /> : <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />}
                  <input 
                    type={method === 'phone' ? 'tel' : 'email'} 
                    placeholder={method === 'phone' ? "Enter Mobile Number" : "Enter Email ID"}
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 font-bold"
                  />
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  Send OTP <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="otp"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-12 pr-4 py-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 font-bold tracking-[1em]"
                  />
                </div>
                <button 
                  onClick={onLoginSuccess}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg shadow-xl hover:bg-black transition-all"
                >
                  Verify & Continue
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative py-4 flex items-center">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="flex-shrink mx-4 text-slate-300 text-[10px] font-black uppercase tracking-widest">Or</span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          <button className="w-full py-5 border-2 border-slate-100 rounded-2xl flex items-center justify-center gap-4 font-bold hover:bg-slate-50 transition-all">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginSignup;
