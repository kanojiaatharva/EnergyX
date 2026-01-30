
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Save, 
  X,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { mockApi } from '../services/mockApi';
import { EnergyRecord, BuildingType } from '../types';

const Records: React.FC = () => {
  const [records, setRecords] = useState<EnergyRecord[]>([]);
  const [search, setSearch] = useState('');
  const [filterBuilding, setFilterBuilding] = useState<string>('all');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [formData, setFormData] = useState<Omit<EnergyRecord, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    consumption: 0,
    cost: 0,
    building: BuildingType.CLASSROOM,
    deviceName: '',
    status: 'optimal'
  });

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    const data = await mockApi.getRecords();
    setRecords(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await mockApi.addRecord(formData);
    setIsAdding(false);
    loadRecords();
  };

  const handleUpdate = async (record: EnergyRecord) => {
    await mockApi.updateRecord(record);
    setEditingId(null);
    loadRecords();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      await mockApi.deleteRecord(id);
      loadRecords();
    }
  };

  const filteredRecords = records.filter(r => {
    const matchesSearch = r.deviceName.toLowerCase().includes(search.toLowerCase());
    const matchesBuilding = filterBuilding === 'all' || r.building === filterBuilding;
    return matchesSearch && matchesBuilding;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Energy Records</h1>
          <p className="text-slate-500">Manage and track individual energy meter logs</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center justify-center space-x-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>New Entry</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Search by device name..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-slate-400" />
          <select 
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            value={filterBuilding}
            onChange={(e) => setFilterBuilding(e.target.value)}
          >
            <option value="all">All Buildings</option>
            {Object.values(BuildingType).map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Device / Building</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Consumption</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isAdding && (
                <tr className="bg-emerald-50/50">
                  <td className="px-6 py-4">
                    <input 
                      className="text-sm p-1 border rounded w-full mb-1"
                      placeholder="Device Name"
                      onChange={e => setFormData({...formData, deviceName: e.target.value})}
                    />
                    <select 
                      className="text-xs p-1 border rounded w-full"
                      onChange={e => setFormData({...formData, building: e.target.value as BuildingType})}
                    >
                      {Object.values(BuildingType).map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="date"
                      className="text-sm p-1 border rounded w-full"
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="number"
                      placeholder="kWh"
                      className="text-sm p-1 border rounded w-24"
                      onChange={e => setFormData({...formData, consumption: Number(e.target.value), cost: Number(e.target.value) * 0.15})}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">Optimal</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button onClick={handleAdd} className="text-emerald-600 hover:text-emerald-700"><Save className="w-5 h-5"/></button>
                      <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-500"><X className="w-5 h-5"/></button>
                    </div>
                  </td>
                </tr>
              )}

              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{record.deviceName}</div>
                    <div className="text-xs text-slate-500">{record.building}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-slate-900">{record.consumption} kWh</div>
                    <div className="text-xs text-slate-500">${record.cost.toFixed(2)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      record.status === 'optimal' ? 'bg-emerald-50 text-emerald-600' :
                      record.status === 'warning' ? 'bg-amber-50 text-amber-600' :
                      'bg-rose-50 text-rose-600'
                    }`}>
                      {record.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-3">
                      <button className="text-slate-400 hover:text-emerald-600 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(record.id)}
                        className="text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <span>Showing {filteredRecords.length} records</span>
          <div className="flex items-center space-x-2">
            <button className="p-1 hover:bg-slate-100 rounded disabled:opacity-30"><ChevronLeft className="w-5 h-5"/></button>
            <span className="font-medium text-slate-900">1</span>
            <button className="p-1 hover:bg-slate-100 rounded disabled:opacity-30"><ChevronRight className="w-5 h-5"/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Records;
