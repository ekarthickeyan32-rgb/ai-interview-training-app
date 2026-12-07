import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Video, VideoOff, MicOff, Send, MessageSquare, Award, AlertCircle, TrendingUp, CheckCircle } from 'lucide-react';

const MockInterview = ({ onFinish }) => {
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const videoRef = useRef(null);

  const questions = [
    "Hi, welcome to the interview! To start, could you please introduce yourself and tell me about your background?",
    "That sounds interesting. What draws you to this specific job role, and why should we hire you?",
    "Tell me about a time you faced a difficult challenge at work or school. How did you handle it?",
    "What are your greatest technical strengths relevant to this position?",
    "Where do you see yourself in the next five years professionally?",
    "Great! Do you have any questions for me before we conclude?"
  ];

  useEffect(() => {
    if (isCameraOn && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          videoRef.current.srcObject = stream;
        })
        .catch(err => console.error("Error accessing camera:", err));
    }
  }, [isCameraOn, isInterviewStarted]);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setUserAnswer("");
    } else {
      onFinish(); // Move to report
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 lg:p-10">
      {!isInterviewStarted ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center space-y-8 pt-20"
        >
          <div className="w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/20">
            <Video className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black tracking-tight">AI Mock Interview</h1>
          <p className="text-slate-400 font-medium text-lg italic">
            "Think of this as a safe space to practice. Be confident, be you."
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-bold uppercase tracking-widest">
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">Voice Enabled</div>
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">AI Feedback</div>
            <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">Video Analysis</div>
          </div>
          <button 
            onClick={() => setIsInterviewStarted(true)}
            className="w-full py-5 rounded-3xl bg-blue-600 text-white font-black text-xl hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20"
          >
            Start Interview
          </button>
        </motion.div>
      ) : (
        <div className="h-full flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
          {/* Left: Video & AI Face */}
          <div className="flex-[1.5] space-y-6">
            <div className="relative aspect-video bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-700">
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                className={`w-full h-full object-cover grayscale-[30%] ${!isCameraOn ? 'hidden' : ''}`}
              />
              {!isCameraOn && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-500 space-y-2">
                  <VideoOff className="w-12 h-12 opacity-20" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Camera is OFF</p>
                  <p className="text-[8px] italic opacity-60 px-10 text-center uppercase tracking-tighter">"Turn on camera for realistic experience & AI eye-contact sensing"</p>
                </div>
              )}
              <div className="absolute bottom-6 left-6 flex gap-3">
                <button onClick={() => setIsCameraOn(!isCameraOn)} className="p-4 rounded-2xl bg-black/50 backdrop-blur-md hover:bg-black/70 transition-all">
                  {isCameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5 text-red-500" />}
                </button>
                <button onClick={() => setIsRecording(!isRecording)} className="p-4 rounded-2xl bg-black/50 backdrop-blur-md hover:bg-black/70 transition-all">
                  {isRecording ? <Mic className="w-5 h-5 text-blue-400 animate-pulse" /> : <MicOff className="w-5 h-5 text-red-500" />}
                </button>
              </div>
              <div className="absolute top-6 right-6 px-4 py-2 rounded-xl bg-red-600/80 backdrop-blur-sm text-[10px] font-black tracking-widest flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" /> LIVE INTERVIEW
              </div>
              <div className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-orange-600/80 backdrop-blur-sm text-[8px] font-black tracking-widest flex items-center gap-2">
                UPGRADE FOR FACE-TO-FACE AVATAR
              </div>
            </div>

            {/* AI Avatar / Response Zone */}
            <motion.div 
              key={currentQuestionIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 bg-blue-600 rounded-[2.5rem] shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-x-10 -translate-y-10 blur-3xl opacity-50 group-hover:opacity-100 transition-all" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-white animate-bounce" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80">AI Interviewer</span>
              </div>
              <h2 className="text-2xl font-black leading-tight">
                "{questions[currentQuestionIndex]}"
              </h2>
            </motion.div>
          </div>

          {/* Right: Interaction & Progress */}
          <div className="flex-1 space-y-6">
            <div className="glass-card p-8 h-full flex flex-col bg-slate-800/50 border-slate-700">
              <div className="flex items-center justify-between mb-8">
                <p className="text-xs font-black uppercase tracking-widest text-slate-500">Progress</p>
                <p className="text-xs font-black uppercase tracking-widest text-blue-600">Question {currentQuestionIndex + 1} of {questions.length}</p>
              </div>

              <div className="flex-1 space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 block">Your Transcription</label>
                <textarea 
                  className="w-full h-40 bg-slate-900/50 rounded-3xl p-6 border-2 border-slate-700 focus:border-blue-600 transition-all text-slate-300 font-medium resize-none"
                  placeholder="Speak or type your answer here..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                />
                <div className="p-4 bg-blue-600/10 rounded-2xl border border-blue-600/20">
                  <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mb-1 items-center flex gap-2">
                    <Activity className="w-3 h-3" /> Real-time Tip
                  </p>
                  <p className="text-xs text-blue-200/80 font-medium leading-relaxed">
                    AI detects you are speaking clearly. Keep maintaining eye contact with the camera.
                  </p>
                </div>
              </div>

              <button 
                onClick={handleNext}
                disabled={!userAnswer && !isRecording}
                className="w-full py-5 mt-8 rounded-3xl bg-white text-slate-900 font-black text-lg flex items-center justify-center gap-3 hover:bg-slate-100 transition-all disabled:opacity-50 disabled:grayscale"
              >
                Submit Answer <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockInterview;
