
import React, { useState, useEffect } from 'react';
import { User } from './types';
import { mockApi } from './services/mockApi';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Records from './pages/Records';
import Login from './pages/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const currentUser = mockApi.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setIsInitializing(false);
  }, []);

  const handleLogin = async (username: string) => {
    const loggedInUser = await mockApi.login(username);
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    mockApi.logout();
    setUser(null);
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-emerald-500 font-medium">Booting Energy-X Systems...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onLogout={handleLogout}
      username={user.username}
    >
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'records' && <Records />}
      {activeTab === 'analytics' && (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-white rounded-3xl border border-slate-200">
           <div className="bg-blue-50 p-6 rounded-full mb-6">
              <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
           </div>
           <h2 className="text-2xl font-bold text-slate-900 mb-2">Detailed Analytics Pro</h2>
           <p className="text-slate-500 max-w-md">Upgrade to Energy-X Pro for granular, second-by-second analytics, heatmaps, and building topology visualization.</p>
           <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">Learn More</button>
        </div>
      )}
      {activeTab === 'settings' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200">
           <h2 className="text-2xl font-bold text-slate-900 mb-8">Account Settings</h2>
           <div className="space-y-6 max-w-lg">
             <div>
               <label className="block text-sm font-semibold text-slate-700 mb-2">Display Name</label>
               <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" defaultValue={user.username} />
             </div>
             <div>
               <label className="block text-sm font-semibold text-slate-700 mb-2">Email Notifications</label>
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm font-medium text-slate-700">Daily Energy Summaries</span>
                  <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
               </div>
             </div>
             <button className="bg-slate-900 text-white px-6 py-2 rounded-xl font-semibold">Save Changes</button>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
