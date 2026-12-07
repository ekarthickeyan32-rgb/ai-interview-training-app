import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, GraduationCap, Briefcase, Languages, ChevronRight, Rocket, CheckCircle2 } from 'lucide-react';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', age: '', education: '', department: '',
    role: 'Fresher', experience: '0-1', jobRole: 'Software', language: 'Tamil + English'
  });

  const steps = [
    { id: 1, title: 'Personal', icon: User },
    { id: 2, title: 'Education', icon: GraduationCap },
    { id: 3, title: 'Career', icon: Briefcase },
    { id: 4, title: 'Language', icon: Languages }
  ];

  const jobRoles = ['Software', 'HR', 'Sales', 'Accounts', 'Mechanical', 'Electrical', 'BPO', 'Government'];

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <motion.div className="w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl p-10 md:p-14 relative overflow-hidden">
        {/* Progress Bar */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-0" />
          {steps.map((s) => (
            <div key={s.id} className="relative z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${step >= s.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border-2 border-slate-100 text-slate-300'}`}>
                {step > s.id ? <CheckCircle2 className="w-5 h-5" /> : s.id}
              </div>
              <p className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-widest ${step >= s.id ? 'text-blue-600' : 'text-slate-300'}`}>{s.title}</p>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Step 1: Personal Info</h2>
              <div className="space-y-6">
                <input 
                  type="text" placeholder="Your Full Name" 
                  className="w-full px-6 py-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 font-bold text-lg"
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <input 
                  type="number" placeholder="Age (Optional)" 
                  className="w-full px-6 py-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 font-bold text-lg"
                  value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})}
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Step 2: Education</h2>
              <div className="space-y-6">
                <select 
                  className="w-full px-6 py-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 font-bold text-lg appearance-none"
                  value={formData.education} onChange={(e) => setFormData({...formData, education: e.target.value})}
                >
                  <option value="">Select Level</option>
                  <option value="School">School</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Degree">Degree</option>
                </select>
                <input 
                  type="text" placeholder="Department (e.g. Computer Science)" 
                  className="w-full px-6 py-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 font-bold text-lg"
                  value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})}
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Step 3: Career Info</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  {['Fresher', 'Experience'].map(r => (
                    <button key={r} onClick={() => setFormData({...formData, role: r})} className={`p-5 rounded-2xl border-2 font-bold ${formData.role === r ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100'}`}>{r}</button>
                  ))}
                </div>
                {formData.role === 'Experience' && (
                  <input 
                    type="number" placeholder="Years of Experience" 
                    className="w-full px-6 py-5 bg-slate-50 rounded-2xl font-bold text-lg"
                    value={formData.experience} onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  />
                )}
                <select 
                  className="w-full px-6 py-5 bg-slate-50 rounded-2xl font-bold text-lg appearance-none"
                  value={formData.jobRole} onChange={(e) => setFormData({...formData, jobRole: e.target.value})}
                >
                  {jobRoles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="4" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Step 4: Interview Language</h2>
              <div className="grid grid-cols-1 gap-4">
                {['Tamil', 'English', 'Tamil + English (Mix)'].map(l => (
                  <button key={l} onClick={() => setFormData({...formData, language: l})} className={`p-6 rounded-3xl border-2 font-bold text-left flex justify-between items-center ${formData.language === l ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100'}`}>
                    {l} {formData.language === l && <CheckCircle2 className="w-6 h-6" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-4 mt-12">
          {step > 1 && <button onClick={prevStep} className="flex-1 py-5 rounded-3xl bg-slate-100 font-bold text-slate-600">Back</button>}
          {step < 4 ? (
            <button onClick={nextStep} className="flex-[2] py-5 rounded-3xl bg-blue-600 text-white font-black text-lg flex items-center justify-center gap-2">Next Step <ChevronRight className="w-5 h-5" /></button>
          ) : (
            <button onClick={() => onComplete(formData)} className="flex-[2] py-5 rounded-3xl bg-slate-900 text-white font-black text-lg flex items-center justify-center gap-2">Create My Interview Plan <Rocket className="w-5 h-5" /></button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;
