import React, { useState, useEffect } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    TrendingUp,
    Zap,
    DollarSign,
    AlertTriangle,
    Calendar,
    Filter
} from 'lucide-react';
import { mockApi } from '../services/mockApi';
import { EnergyRecord, BuildingType } from '../types';
import { BUILDING_COLORS } from '../constants';

const Analytics: React.FC = () => {
    const [records, setRecords] = useState<EnergyRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [timeRange, setTimeRange] = useState('all');

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await mockApi.getRecords();
            setRecords(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    // Process data for charts
    const totalConsumption = records.reduce((sum, r) => sum + r.consumption, 0);
    const totalCost = records.reduce((sum, r) => sum + r.cost, 0);
    const efficiencyScore = 85; // Mock score for now

    // Group by date for trends
    const trendData = (Object.values(records.reduce((acc, curr) => {
        const date = curr.date;
        if (!acc[date]) {
            acc[date] = { date, consumption: 0, cost: 0 };
        }
        acc[date].consumption += curr.consumption;
        acc[date].cost += curr.cost;
        return acc;
    }, {} as Record<string, { date: string; consumption: number; cost: number }>)) as { date: string; consumption: number; cost: number }[])
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Group by building for pie chart
    const buildingData = (Object.values(records.reduce((acc, curr) => {
        if (!acc[curr.building]) {
            acc[curr.building] = { name: curr.building, value: 0 };
        }
        acc[curr.building].value += curr.consumption;
        return acc;
    }, {} as Record<string, { name: string; value: number }>)) as { name: string; value: number }[]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-4 border border-slate-200 shadow-lg rounded-xl">
                    <p className="font-bold text-slate-800 mb-2">{label}</p>
                    {payload.map((entry: any, index: number) => (
                        <p key={index} className="text-sm" style={{ color: entry.color }}>
                            {entry.name}: {entry.value.toLocaleString()} {entry.name === 'cost' ? '$' : 'kWh'}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    if (isLoading) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Detailed Analytics</h1>
                    <p className="text-slate-500">Comprehensive energy usage insights and trends</p>
                </div>

                <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200">
                    {['7d', '30d', '90d', 'all'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${timeRange === range
                                ? 'bg-slate-900 text-white shadow-sm'
                                : 'text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            {range === 'all' ? 'All Time' : `Last ${range.replace('d', ' Days')}`}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-emerald-50 p-3 rounded-xl">
                            <Zap className="w-6 h-6 text-emerald-600" />
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> +12.5%
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Total Consumption</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{totalConsumption.toLocaleString()} kWh</h3>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-blue-50 p-3 rounded-xl">
                            <DollarSign className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-1 rounded-full flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> +5.2%
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Total Cost</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">${totalCost.toLocaleString()}</h3>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-purple-50 p-3 rounded-xl">
                            <AlertTriangle className="w-6 h-6 text-purple-600" />
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                            Optimal
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Efficiency Score</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{efficiencyScore}/100</h3>
                </div>
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Consumption Trend */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Consumption Trend</h3>
                            <p className="text-sm text-slate-500">Daily energy usage over time</p>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg">
                            <Calendar className="w-5 h-5 text-slate-500" />
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748B', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748B', fontSize: 12 }}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Line
                                    type="monotone"
                                    dataKey="consumption"
                                    stroke="#10B981"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 6, fill: '#10B981' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Cost Analysis */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Cost Analysis</h3>
                            <p className="text-sm text-slate-500">Daily cost breakdown</p>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg">
                            <DollarSign className="w-5 h-5 text-slate-500" />
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748B', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748B', fontSize: 12 }}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar
                                    dataKey="cost"
                                    fill="#3B82F6"
                                    radius={[4, 4, 0, 0]}
                                    barSize={32}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Building Distribution & Efficiency */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Building Distribution */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Building Distribution</h3>
                            <p className="text-sm text-slate-500">Energy consumption by facility type</p>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg">
                            <Filter className="w-5 h-5 text-slate-500" />
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="h-[300px] w-full md:w-1/2">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={buildingData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {buildingData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={BUILDING_COLORS[entry.name as BuildingType] || '#CBD5E1'} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full md:w-1/2 space-y-4">
                            {buildingData.map((entry, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: BUILDING_COLORS[entry.name as BuildingType] || '#CBD5E1' }}
                                        />
                                        <span className="font-medium text-slate-700">{entry.name}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-slate-900 font-bold">{entry.value.toLocaleString()} kWh</span>
                                        <span className="text-xs text-slate-500 font-medium w-12 text-right">
                                            {((entry.value / totalConsumption) * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Efficiency Insights */}
                <div className="bg-slate-900 p-6 rounded-2xl shadow-sm text-white">
                    <h3 className="text-lg font-bold mb-2">AI Insights</h3>
                    <p className="text-slate-400 text-sm mb-6">Smart recommendations based on usage patterns</p>

                    <div className="space-y-4">
                        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                            <div className="flex items-start gap-3">
                                <div className="bg-amber-500/10 p-2 rounded-lg mt-1">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-amber-500 text-sm">Peak Usage Warning</h4>
                                    <p className="text-slate-300 text-xs mt-1">Laboratory consumption spikes between 2 PM - 4 PM. Consider scheduling high-load tasks for off-peak hours.</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                            <div className="flex items-start gap-3">
                                <div className="bg-emerald-500/10 p-2 rounded-lg mt-1">
                                    <Zap className="w-4 h-4 text-emerald-500" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-emerald-500 text-sm">Optimization Opportunity</h4>
                                    <p className="text-slate-300 text-xs mt-1">Lighting efficiency in Dormitories can be improved by 15% with automated scheduling.</p>
                                </div>
                            </div>
                        </div>

                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors text-sm mt-4">
                            Generate Full Report
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Analytics;
