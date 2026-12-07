import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, CreditCard, Activity, TrendingUp } from 'lucide-react';

const Admin = () => {
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem('agx_token');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/v1/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(res.data.stats);
    } catch (err) {
      console.error("Access Denied");
    }
  };

  const StatCard = ({ title, value, color, icon: Icon }) => (
    <div className="glass-card p-8 border-b-4" style={{ borderColor: color }}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl bg-opacity-10`} style={{ backgroundColor: color }}>
          <Icon className="w-6 h-6" style={{ color: color }} />
        </div>
        <TrendingUp className="w-4 h-4 text-emerald-500" />
      </div>
      <p className="text-slate-500 text-xs font-black uppercase tracking-widest">{title}</p>
      <h2 className="text-3xl font-black text-slate-900 mt-1">{value}</h2>
    </div>
  );

  if (!stats) return <div className="p-20 text-center font-bold">Authentication Required...</div>;

  return (
    <div className="p-10 space-y-10 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">System Administration</h1>
        <p className="text-slate-500 font-medium">Real-time oversight of AGX infrastructure.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={stats.totalUsers} color="#3b82f6" icon={Users} />
        <StatCard title="Premium Tier" value={stats.premiumUsers} color="#8b5cf6" icon={Activity} />
        <StatCard title="Active Sims" value={stats.totalSimulations} color="#10b981" icon={Activity} />
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue}`} color="#f59e0b" icon={CreditCard} />
      </div>

      <div className="glass-card p-1">
        <div className="p-6 border-b">
          <h3 className="font-black text-slate-900">Regional User Growth</h3>
        </div>
        <div className="p-10 h-64 flex items-end justify-between gap-4">
          {/* Mock Graph Bars */}
          {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
            <div key={i} className="flex-1 bg-blue-100 rounded-t-lg relative group transition-all">
              <div 
                className="absolute bottom-0 w-full bg-blue-600 rounded-t-lg transition-all group-hover:bg-blue-500" 
                style={{ height: `${h}%` }} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
