import React from 'react';
import { useNavigate } from 'react-router-dom';

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();

  const sections = [
    { icon: 'tune', label: 'Display Settings' },
    { icon: 'settings', label: 'General' },
    { icon: 'person', label: 'About Developer' },
    { icon: 'description', label: 'Terms & Conditions' },
  ];

  return (
    <div className="h-full w-full relative flex flex-col overflow-hidden">
      {/* Background Map Simulation */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1u4yv7mN6V33785C9vEVpMWGSKdXaq4pqzC02_wG6IOg2ewhq44qXiXdPS9V7oEEc0nUgun4M9k-PSxNiwDJ4Zf51gseUyTYPPGdoP0XZj_BD1Sq9mUEQUxkN16GJ5zSKdDXqIvtn3v6EddenutgAoj1IiA2Ac74gIaVTcFfI9S4DtpnizQOmnpwJ_g0LlGobwq755mVeMX0jck2_DWzQiqnhfR_Aqh0HLtOrPeob6w-n5NF3BY147F240SYwxXsx-DWsLwwCe6w8")',
          opacity: 0.9
        }}
      ></div>

      <div className="flex-1 relative z-10 bg-white/85 backdrop-blur-2xl flex flex-col">
       <header className="flex items-center gap-3 p-4 bg-white/50 backdrop-blur-md border-b border-white/40 sticky top-0">
          <button onClick={() => navigate(-1)} className="text-primary font-medium flex items-center gap-1 hover:opacity-70 transition-opacity">
             <span className="material-symbols-outlined">arrow_back_ios</span>
             Back
          </button>
          <h1 className="text-lg font-bold text-gray-900 flex-1 text-center pr-12">Settings</h1>
       </header>

       <div className="flex-1 py-6 px-4 overflow-y-auto">
          <div className="bg-white/60 backdrop-blur-md rounded-xl border border-white/50 overflow-hidden shadow-sm mb-8">
             {sections.map((item, idx) => (
                <button 
                  key={idx} 
                  className={`w-full flex items-center gap-3 p-4 hover:bg-white/50 transition-colors ${idx !== sections.length - 1 ? 'border-b border-gray-100/50' : ''}`}
                >
                   <span className="material-symbols-outlined text-gray-400">{item.icon}</span>
                   <span className="flex-1 text-left font-medium text-gray-900">{item.label}</span>
                   <span className="material-symbols-outlined text-gray-300 text-sm">arrow_forward_ios</span>
                </button>
             ))}
          </div>

          <button 
             onClick={() => navigate('/login')}
             className="w-full bg-white/60 backdrop-blur-md border border-white/50 text-red-500 font-bold py-3.5 rounded-xl shadow-sm active:bg-red-50/50 transition-colors"
          >
             Log Out
          </button>
       </div>
      </div>
    </div>
  );
};

export default SettingsScreen;