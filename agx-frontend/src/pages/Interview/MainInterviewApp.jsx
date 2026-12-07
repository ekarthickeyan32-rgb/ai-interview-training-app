import React, { useState, useEffect } from 'react';
import Onboarding from './Onboarding';
import Roadmap from './Roadmap';
import api from '../../utils/api';
import Dashboard from './Dashboard';

const MainInterviewApp = () => {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [view, setView] = useState('dashboard'); // 'dashboard', 'onboarding', 'roadmap'

  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    try {
      const profileRes = await api.get('/profile');
      setProfile(profileRes.data.data);
      
      const roadmapRes = await api.get('/roadmap');
      setRoadmap(roadmapRes.data.data);
      
      setView('dashboard');
    } catch (err) {
      if (err.response?.status === 404) {
        setView('onboarding');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOnboardingComplete = async (formData) => {
    try {
      setLoading(true);
      // 1. Save Profile
      const pRes = await api.post('/profile', {
        education: formData.education,
        experience_years: formData.role === 'Fresher' ? 0 : parseInt(formData.experience),
        job_role: formData.jobRole,
        sector: formData.jobRole, // Simplified
        target_company_type: 'MNC' // default
      });
      setProfile(pRes.data.data);

      // 2. Generate Roadmap
      const rRes = await api.post('/roadmap/generate');
      setRoadmap(rRes.data.data);

      setView('dashboard');
    } catch (err) {
      console.error('Error in onboarding:', err);
      alert('Failed to generate roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="font-black text-slate-900 uppercase tracking-widest text-xs">Aivora AI Processing...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {view === 'onboarding' && <Onboarding onComplete={handleOnboardingComplete} />}
      {view === 'dashboard' && (
        <Dashboard 
          userName={profile?.name} 
          roadmap={roadmap}
          onNavigate={(target) => target === 'roadmap' ? setView('roadmap') : null}
        />
      )}
      {view === 'roadmap' && (
        <div className="bg-white">
           <button onClick={() => setView('dashboard')} className="m-8 px-6 py-2 bg-slate-100 rounded-xl font-bold">Back to Dashboard</button>
           <Roadmap roadmapData={roadmap} />
        </div>
      )}
    </div>
  );
};

export default MainInterviewApp;
