import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FavoritesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'stations' | 'routes'>('stations');

  return (
    <div className="h-full w-full bg-[#f5f8f5] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white pt-5 pb-2 px-4 flex items-center justify-between shadow-sm z-20">
        <button onClick={() => navigate('/')} className="size-10 bg-green-50 rounded-full flex items-center justify-center">
             <span className="material-symbols-outlined text-primary text-xl">arrow_back</span>
        </button>
        <h1 className="text-xl font-black text-gray-900">MinibusGo</h1>
        <div className="relative">
            <span className="material-symbols-outlined text-gray-600 text-2xl">notifications</span>
            <span className="absolute top-0.5 right-0.5 size-2 bg-green-500 rounded-full border border-white"></span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-100 z-20">
         <button 
           onClick={() => setActiveTab('stations')}
           className={`flex-1 py-4 text-sm font-bold relative transition-colors ${activeTab === 'stations' ? 'text-primary' : 'text-gray-400'}`}
         >
            Favorite Stations
            {activeTab === 'stations' && <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-t-full"></div>}
         </button>
         <button 
           onClick={() => setActiveTab('routes')}
           className={`flex-1 py-4 text-sm font-bold relative transition-colors ${activeTab === 'routes' ? 'text-primary' : 'text-gray-400'}`}
         >
            Favorite Routes
            {activeTab === 'routes' && <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-t-full"></div>}
         </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto pb-32">
        
        {activeTab === 'stations' ? (
            <div className="p-4 space-y-6">
                {/* Closest To You Section */}
                <div>
                   <div className="flex items-center justify-between mb-3 px-1">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Closest to You</h3>
                      <div className="flex items-center gap-1 text-primary">
                         <span className="material-symbols-outlined text-[14px] material-symbols-filled">my_location</span>
                         <span className="text-[10px] font-bold uppercase">GPS Active</span>
                      </div>
                   </div>

                   {/* Complex Station Card */}
                   <div className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 relative">
                      
                      <div className="flex justify-between items-start mb-4">
                         <div>
                            <h2 className="text-lg font-black text-gray-900 leading-tight mb-1">Causeway Bay (Sugar St)</h2>
                            <p className="text-xs text-gray-500 font-medium">0.1km away • Sugar Street, CWB</p>
                         </div>
                         <div className="size-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-inner">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoBr6es3aBNBfPpZuUDvQyHGdagnmb1frgg1mZ44b_Ku_lXpGXWnC1KKvA6Q1SzDbsdwEUgM4DkEhuCKO73C9qmHC_yJ_sB_erqhb_cT_2QCykUXdimuFnyJNyCdhm8o2rZat9sNQpBPHJdlSVJrfqOQe7YHQcJbAlkuyYQvtPJHYywSlF8FsAdFe1WtXlQIjGsX2aBezMJv-GW1n7EdGr8zLKcRUVQyNwT8ZYaOeEPYJbjheD4atRG0bUcN1W4NtGjJXha-_tvZaK" className="w-full h-full object-cover" alt="Map" />
                         </div>
                      </div>

                      <div className="flex items-center gap-3 mb-6">
                         <div className="relative group">
                             {/* Popover Bubble (Hover State) */}
                             <div className="absolute bottom-full left-0 mb-2 w-max z-30 opacity-0 invisible translate-y-2 scale-95 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300 ease-out pointer-events-none">
                                <div className="bg-red-50 text-red-800 text-[11px] font-bold px-3 py-2 rounded-xl border border-red-100 shadow-xl relative">
                                   Est. 90 people waiting, ~3 buses estimate
                                   <div className="absolute -bottom-1.5 left-4 size-3 bg-red-50 border-r border-b border-red-100 transform rotate-45"></div>
                                </div>
                             </div>

                             <div className="bg-hk-red text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm shadow-red-200 cursor-help">
                                <span className="material-symbols-outlined text-[16px] material-symbols-filled">group</span>
                                <span className="text-xs font-bold">Very Crowded</span>
                             </div>
                         </div>

                         <button className="border border-green-200 bg-green-50 text-primary px-3 py-1.5 rounded-full flex items-center gap-1.5 active:bg-green-100 transition-colors">
                            <span className="material-symbols-outlined text-[16px]">directions_walk</span>
                            <span className="text-xs font-bold">Navigate</span>
                         </button>
                      </div>

                      <div className="h-px bg-gray-100 w-full mb-4"></div>

                      <div className="text-center mb-3">
                         <p className="text-[11px] font-bold text-gray-900">Crowd verification (GPS Confirmed)</p>
                      </div>

                      <div className="flex gap-3">
                         <button className="flex-1 bg-primary text-white py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-transform">
                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                            Confirm
                         </button>
                         <button className="flex-1 bg-red-50 text-red-600 border border-red-100 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:bg-red-100 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">cancel</span>
                            Deny
                         </button>
                      </div>
                   </div>
                </div>

                {/* Saved Stations Section */}
                <div>
                   <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">Saved Stations</h3>
                   <div className="space-y-3">
                      
                      {/* Station Item 1 */}
                      <div className="bg-white rounded-[24px] p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                         <div className="flex-1">
                            <h3 className="text-[15px] font-black text-gray-900 mb-0.5">Mong Kok East Station</h3>
                            <p className="text-[11px] text-gray-500 font-medium mb-3">2.4km away • Luen Wan St</p>
                            <div className="flex items-center gap-2">
                               <div className="bg-hk-yellow text-white px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                  <span className="material-symbols-outlined text-[14px] material-symbols-filled">group</span>
                                  <span className="text-[10px] font-bold">Moderate</span>
                               </div>
                               <button className="border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full flex items-center gap-1">
                                  <span className="material-symbols-outlined text-[14px]">directions_walk</span>
                                  <span className="text-[10px] font-bold">Navigate</span>
                               </button>
                            </div>
                         </div>
                         <div className="size-20 rounded-xl overflow-hidden bg-gray-100 shadow-sm shrink-0">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTKtqtw2l6vglMY9adaWZx82PlYs-FgJsCUdvEi54RQ5-O47Q8CL9_7XRIYP8AKJ1BrRxM4QzuoTfbCg1q5LumTDFIcGo5fNuXbxsWSROJ-kre64enO1vVY63f4hXcb7Y7SuB2lJFQ1t5ISoYAxzdIrWkk62U5Su1NciuFbUV6gy2_yxrtCAqBHkmP9YXsBIMQdyjRNhXWJF9BnqyfO083wK-qWBpv753H3rC4L4LgPY5SeZ9NeKmuQluk2R3yivsppj11DuE5cLuB" className="w-full h-full object-cover" alt="Station" />
                         </div>
                      </div>

                      {/* Station Item 2 */}
                      <div className="bg-white rounded-[24px] p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                         <div className="flex-1">
                            <h3 className="text-[15px] font-black text-gray-900 mb-0.5">Shatin Town Centre</h3>
                            <p className="text-[11px] text-gray-500 font-medium mb-3">12.1km away • Wang Pok St</p>
                            <div className="flex items-center gap-2">
                               <div className="bg-primary text-white px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                  <span className="material-symbols-outlined text-[14px] material-symbols-filled">person</span>
                                  <span className="text-[10px] font-bold">Quiet</span>
                               </div>
                               <button className="border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full flex items-center gap-1">
                                  <span className="material-symbols-outlined text-[14px]">directions_walk</span>
                                  <span className="text-[10px] font-bold">Navigate</span>
                               </button>
                            </div>
                         </div>
                         <div className="size-20 rounded-xl overflow-hidden bg-gray-100 shadow-sm shrink-0 flex items-center justify-center">
                            <span className="material-symbols-outlined text-gray-300 text-3xl">image</span>
                         </div>
                      </div>

                   </div>
                </div>
            </div>
        ) : (
            <div className="p-4 space-y-4">
                {/* Route Item 1 */}
                <button 
                  onClick={() => navigate('/route-comparison')}
                  className="w-full bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.99] transition-transform"
                >
                    <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                           <h3 className="text-lg font-black text-gray-900">Home → Office</h3>
                           <span className="material-symbols-outlined text-primary text-[18px] material-symbols-filled">star</span>
                        </div>
                        <p className="text-xs font-medium text-gray-500">Via Minibus 10A & MTR</p>
                    </div>
                    <span className="material-symbols-outlined text-gray-300">arrow_forward_ios</span>
                </button>

                {/* Route Item 2 */}
                <button 
                  onClick={() => navigate('/route-comparison')}
                  className="w-full bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.99] transition-transform"
                >
                    <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                           <h3 className="text-lg font-black text-gray-900">Gym → Central</h3>
                           <span className="material-symbols-outlined text-primary text-[18px] material-symbols-filled">star</span>
                        </div>
                        <p className="text-xs font-medium text-gray-500">Via Minibus 25 & MTR Island Line</p>
                    </div>
                    <span className="material-symbols-outlined text-gray-300">arrow_forward_ios</span>
                </button>

                {/* Route Item 3 */}
                <button 
                  onClick={() => navigate('/route-comparison')}
                  className="w-full bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.99] transition-transform"
                >
                    <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                           <h3 className="text-lg font-black text-gray-900">Weekend → Sai Kung</h3>
                           <span className="material-symbols-outlined text-primary text-[18px] material-symbols-filled">star</span>
                        </div>
                        <p className="text-xs font-medium text-green-600">Via Minibus 1A (Direct)</p>
                    </div>
                    <span className="material-symbols-outlined text-gray-300">arrow_forward_ios</span>
                </button>

                {/* Add New Route */}
                <button className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-5 flex items-center justify-center gap-2 text-primary font-bold hover:bg-green-50/50 hover:border-primary/30 transition-colors">
                    <span className="material-symbols-outlined bg-green-100 rounded-full p-0.5">add</span>
                    Add New Route
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesScreen;