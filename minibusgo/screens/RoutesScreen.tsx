import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoutesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'nearby' | 'favorites' | 'recent'>('nearby');
  
  // Mock Data matching the design
  const routes = [
    {
      id: '11M',
      number: '11M',
      colorClass: 'bg-primary',
      name: 'Diamond Hill Stn',
      detail: '150m away • Exit A1',
      status: 'available', // available | full
      statusText: '4m away • 8 seats avail.',
      next: '12m',
      isFavorite: false
    },
    {
      id: '19M',
      number: '19M',
      colorClass: 'bg-hk-blue',
      name: 'Diamond Hill PTI',
      detail: '280m away • Platform 3',
      status: 'available',
      statusText: '2m away • 14 seats avail.',
      next: '8m',
      isFavorite: true
    },
    {
      id: '70',
      number: '70',
      colorClass: 'bg-primary',
      name: 'Lung Cheung Rd',
      detail: '420m away • Bus Stop 2',
      status: 'full',
      statusText: '9m away • Full capacity',
      next: '15m',
      isFavorite: false
    }
  ];

  const [localRoutes, setLocalRoutes] = useState(routes);

  const toggleFavorite = (id: string) => {
    setLocalRoutes(localRoutes.map(r => r.id === id ? { ...r, isFavorite: !r.isFavorite } : r));
  };

  return (
    <div className="h-full w-full bg-[#f5f8f5] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="pt-8 pb-4 px-5 bg-[#f5f8f5]/95 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Routes</h1>
          <button 
            onClick={() => navigate('/search')}
            className="size-11 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center active:scale-95 transition-transform hover:bg-gray-50"
          >
            <span className="material-symbols-outlined text-gray-400">search</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-1">
          <button 
            onClick={() => setActiveFilter('nearby')}
            className={`px-6 py-2.5 rounded-full text-[11px] font-black tracking-wider transition-all shadow-sm ${
              activeFilter === 'nearby' 
                ? 'bg-primary text-white shadow-primary/20' 
                : 'bg-white text-gray-400 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            NEARBY
          </button>
          <button 
            onClick={() => navigate('/favorites')}
            className={`px-6 py-2.5 rounded-full text-[11px] font-black tracking-wider transition-all shadow-sm ${
              activeFilter === 'favorites' 
                ? 'bg-primary text-white shadow-primary/20' 
                : 'bg-white text-gray-400 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            FAVORITES
          </button>
          <button 
            onClick={() => navigate('/recent-history')}
            className={`px-6 py-2.5 rounded-full text-[11px] font-black tracking-wider transition-all shadow-sm ${
              activeFilter === 'recent' 
                ? 'bg-primary text-white shadow-primary/20' 
                : 'bg-white text-gray-400 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            RECENT
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-32 pt-2">
        <div className="flex items-center justify-between mb-4 px-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Closest Routes to You</span>
          <div className="flex items-center gap-1.5 text-primary">
            <span className="material-symbols-outlined text-[14px] animate-spin">my_location</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">Refining...</span>
          </div>
        </div>

        <div className="space-y-4">
          {localRoutes.map((route) => (
            <div 
                key={route.id} 
                onClick={() => navigate('/station/diamond-hill')}
                className="bg-white rounded-[2rem] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-white active:scale-[0.99] transition-transform"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`size-14 ${route.colorClass} rounded-2xl flex items-center justify-center shadow-lg shadow-gray-200 shrink-0`}>
                    <span className="text-white font-black text-xl tracking-tight">{route.number}</span>
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-gray-900 leading-tight mb-1">{route.name}</h3>
                    <p className="text-[13px] font-medium text-gray-400">{route.detail}</p>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(route.id); }}
                  className="active:scale-90 transition-transform p-1"
                >
                  <span className={`material-symbols-outlined text-[24px] ${route.isFavorite ? 'material-symbols-filled text-hk-yellow' : 'text-gray-300'}`}>
                    star
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className={`px-3 py-2 rounded-full flex items-center gap-2 ${
                  route.status === 'available' ? 'bg-[#E8F5E9] text-[#1B5E20]' : 'bg-[#FFEBEE] text-[#C62828]'
                }`}>
                  {route.status === 'available' && <div className="size-2 rounded-full bg-[#2E7D32]"></div>}
                  <span className="text-[11px] font-bold tracking-tight">{route.statusText}</span>
                </div>
                <span className="text-[12px] font-bold text-gray-400">Next: {route.next}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoutesScreen;