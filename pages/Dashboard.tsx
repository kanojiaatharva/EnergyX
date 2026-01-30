
import React, { useEffect, useState } from 'react';
import { 
  Zap, 
  DollarSign, 
  Activity, 
  AlertTriangle,
  BrainCircuit,
  Loader2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { mockApi } from '../services/mockApi';
import { EnergyRecord, DashboardStats, BuildingType } from '../types';
import { BUILDING_COLORS } from '../constants';
import StatsCard from '../components/StatsCard';
import { getAiRecommendations } from '../services/aiService';

const Dashboard: React.FC = () => {
  const [records, setRecords] = useState<EnergyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await mockApi.getRecords();
      setRecords(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const stats: DashboardStats = {
    totalConsumption: records.reduce((acc, r) => acc + r.consumption, 0),
    totalCost: records.reduce((acc, r) => acc + r.cost, 0),
    efficiencyScore: 84, // Mock calculated value
    activeAlerts: records.filter(r => r.status === 'critical').length,
  };

  const pieData = Object.values(BuildingType).map(type => ({
    name: type,
    value: records.filter(r => r.building === type).reduce((acc, r) => acc + r.consumption, 0)
  })).filter(d => d.value > 0);

  const handleAiAnalyze = async () => {
    setAiLoading(true);
    const recs = await getAiRecommendations(records);
    setRecommendations(recs);
    setAiLoading(false);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
        <p className="text-slate-500 font-medium">Aggregating Energy Data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Overview</h1>
          <p className="text-slate-500">Real-time consumption analytics across campus</p>
        </div>
        <button 
          onClick={handleAiAnalyze}
          disabled={aiLoading}
          className="flex items-center justify-center space-x-2 bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-sm disabled:opacity-50"
        >
          {aiLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <BrainCircuit className="w-5 h-5" />
          )}
          <span>{aiLoading ? 'Thinking...' : 'AI Analysis'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Consumption" 
          value={`${stats.totalConsumption.toLocaleString()} kWh`} 
          icon={Zap} 
          trend={{ value: 12, isUp: false }}
          color="emerald"
        />
        <StatsCard 
          label="Estimated Cost" 
          value={`$${stats.totalCost.toLocaleString()}`} 
          icon={DollarSign} 
          trend={{ value: 5, isUp: true }}
          color="blue"
        />
        <StatsCard 
          label="Efficiency Score" 
          value={`${stats.efficiencyScore}%`} 
          icon={Activity} 
          color="amber"
        />
        <StatsCard 
          label="Active Alerts" 
          value={stats.activeAlerts} 
          icon={AlertTriangle} 
          color="rose"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Consumption Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Consumption by Meter</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={records.slice(0, 8)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="deviceName" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="consumption" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Building Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Building Distribution</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={BUILDING_COLORS[entry.name as BuildingType]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {recommendations && (
        <div className="bg-white border-l-4 border-emerald-500 p-8 rounded-2xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center space-x-3 mb-4">
            <BrainCircuit className="w-6 h-6 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">Smart Recommendations</h2>
          </div>
          <div className="prose prose-slate max-w-none">
            {recommendations.split('\n').map((line, i) => (
              <p key={i} className="text-slate-700 leading-relaxed mb-2">{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
