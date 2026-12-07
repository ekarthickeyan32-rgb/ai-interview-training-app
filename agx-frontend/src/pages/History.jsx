import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Download, History as HistoryIcon, FileText } from 'lucide-react';

const History = () => {
  const [sims, setSims] = useState([]);
  const token = localStorage.getItem('agx_token');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/v1/simulations/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSims(res.data.data);
    } catch (err) {
      console.error("Failed to fetch history");
    }
  };

  const handleExport = (simId) => {
    alert(`Exporting Simulation ${simId} data... (Paid Feature)`);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            <HistoryIcon className="w-8 h-8 text-blue-600" />
            Simulation History
          </h1>
          <p className="text-slate-500 font-medium">Review and analyze your past gravity experiments.</p>
        </div>
      </div>

      <div className="grid gap-4">
        {sims.length > 0 ? sims.map((sim) => (
          <motion.div 
            key={sim._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6 flex items-center justify-between hover:border-blue-200 transition-all group"
          >
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center font-bold text-blue-600 border border-blue-100">
                {sim.gravityValue}G
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Recorded Experiment</p>
                <p className="text-xs text-slate-400 font-bold uppercase trekking-widest">
                  {new Date(sim.createdAt).toLocaleDateString()} • {new Date(sim.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => handleExport(sim._id)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:shadow-lg transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </button>
            </div>
          </motion.div>
        )) : (
          <div className="glass-card p-20 text-center border-dashed border-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-300" />
            </div>
            <p className="font-bold text-slate-400">No simulations recorded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
