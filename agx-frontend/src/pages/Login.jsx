import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
  const { login } = useAuth();

  const handleGoogleMock = async () => {
    // In production, this would use Google Identity Services SDK
    console.log("Initializing Google OAuth Flow...");
    await login("mock_id_token");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card p-10 text-center shadow-2xl space-y-8"
      >
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl mx-auto shadow-xl">
          A
        </div>
        
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-slate-900 mb-2">AGX System</h1>
          <p className="text-slate-500 font-medium">Control gravity with AI power.</p>
        </div>

        <button 
          onClick={handleGoogleMock}
          className="w-full flex items-center justify-center gap-4 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all group overflow-hidden relative shadow-lg"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out opacity-20" />
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          <span>Continue with Google</span>
        </button>

        <button 
          onClick={handleGoogleMock}
          className="w-full py-4 border-2 border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all"
        >
          Login as Guest (Temporary)
        </button>

        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
          No Password Required • Safe & Secure
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
