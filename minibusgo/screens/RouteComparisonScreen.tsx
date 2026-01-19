import React from 'react';
import { useNavigate } from 'react-router-dom';

const RouteComparisonScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full flex flex-col bg-[#F4F9F4] font-sans text-[#1C1C1E] overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-[#D1D1D6]/30">
        <div className="flex items-center px-4 py-3 justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-start text-primary w-10 h-10 -ml-2"
          >
            <span className="material-symbols-outlined font-bold text-[28px]">chevron_left</span>
          </button>
          <h2 className="text-[#1C1C1E] text-[17px] font-semibold leading-tight tracking-tight flex-1 text-center">Home → Office</h2>
          <div className="w-10"></div> {/* Spacer to balance the header */}
        </div>
      </div>

      <main className="flex-1 pb-10">
        {/* Alert Banner */}
        <div className="mx-4 mt-5 mb-4">
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-3 shadow-[0_4px_12px_rgba(239,68,68,0.1)]">
            <span className="material-symbols-outlined text-red-500 text-[24px]">error</span>
            <div>
              <p className="text-[14px] font-bold text-red-700">Minibus 10A Delay</p>
              <p className="text-[12px] text-red-600/90 leading-snug">Heavy traffic at Garden Road. Minibus 10A is currently 'Full' and experiencing significant delays.</p>
            </div>
          </div>
        </div>

        <div className="px-4 space-y-6">
          {/* Recommended Route */}
          <section>
            <div className="flex justify-between items-end mb-3 px-1">
              <h3 className="text-[#8E8E93] text-[12px] font-bold uppercase tracking-widest">Reliable Alternative</h3>
              <span className="text-[11px] font-extrabold text-white bg-green-600 px-3 py-1 rounded-full shadow-sm uppercase">Recommended</span>
            </div>
            <div className="bg-white rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] overflow-hidden border-2 border-green-500">
              <div className="p-5">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#0076BE]/10 p-2.5 rounded-2xl">
                      <span className="material-symbols-outlined text-[#0076BE] text-[32px] material-symbols-filled">train</span>
                    </div>
                    <div>
                      <p className="text-[17px] font-bold text-[#0076BE]">MTR Island Line</p>
                      <p className="text-[13px] text-green-600 font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] material-symbols-filled">check_circle</span>
                        Regular service
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[32px] font-black text-primary leading-none tracking-tight">24m</p>
                    <p className="text-[10px] font-bold text-[#8E8E93] uppercase mt-1 tracking-wider">Total Est.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4 mb-4 border border-gray-100">
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <span className="material-symbols-outlined text-[#8E8E93] text-xl">directions_walk</span>
                    <p className="text-[11px] font-bold">8m</p>
                  </div>
                  <span className="material-symbols-outlined text-[#D1D1D6] text-xs">arrow_forward_ios</span>
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <span className="material-symbols-outlined text-[#0076BE] text-xl material-symbols-filled">train</span>
                    <p className="text-[11px] font-bold text-[#0076BE]">16m</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center px-1 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#8E8E93] text-[18px]">payments</span>
                    <p className="text-[14px] font-medium">$12.50</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-600 text-[18px]">bolt</span>
                    <p className="text-[14px] font-bold text-green-600">Save 11 mins today</p>
                  </div>
                </div>
                <button className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-[16px] shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                  Select Recommended Route
                  <span className="material-symbols-outlined text-[20px] material-symbols-filled">task_alt</span>
                </button>
              </div>
            </div>
          </section>

          {/* Delayed Route */}
          <section>
            <div className="flex justify-between items-end mb-3 px-1">
              <h3 className="text-[#8E8E93] text-[12px] font-bold uppercase tracking-widest">Delayed Route</h3>
              <span className="text-[11px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">DELAYED</span>
            </div>
            <div className="bg-[#FFF5F5] rounded-3xl shadow-[0_4px_20px_-2px_rgba(0,100,0,0.05)] overflow-hidden border border-red-200/50 opacity-90">
              <div className="p-5">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2.5 rounded-2xl">
                      <span className="material-symbols-outlined text-red-600 text-[32px]">airport_shuttle</span>
                    </div>
                    <div>
                      <p className="text-[18px] font-extrabold tracking-tight">Minibus 10A</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="material-symbols-outlined text-[15px] text-red-600 material-symbols-filled">event_seat</span>
                        <p className="text-[13px] font-bold text-red-600">0 seats (Full)</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex flex-col items-end">
                      <p className="text-[36px] font-black text-red-600 leading-none tracking-tighter">35m</p>
                      <span className="text-[10px] font-bold bg-red-600 text-white px-1.5 py-0.5 rounded mt-1.5 whitespace-nowrap">EXPECTED DELAY</span>
                    </div>
                    <p className="text-[10px] font-bold text-[#8E8E93] uppercase mt-1 tracking-wider">Total Est.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-red-100/30 rounded-2xl p-4 mb-5 border border-red-100">
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <span className="material-symbols-outlined text-[#8E8E93] text-xl">directions_walk</span>
                    <p className="text-[11px] font-bold">3m</p>
                  </div>
                  <span className="material-symbols-outlined text-[#D1D1D6] text-xs">arrow_forward_ios</span>
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <span className="material-symbols-outlined text-red-500 text-xl material-symbols-filled">airport_shuttle</span>
                    <p className="text-[11px] font-bold text-red-500">29m</p>
                  </div>
                  <span className="material-symbols-outlined text-[#D1D1D6] text-xs">arrow_forward_ios</span>
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <span className="material-symbols-outlined text-[#8E8E93] text-xl">directions_walk</span>
                    <p className="text-[11px] font-bold">3m</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-red-200/50 flex justify-between items-center px-1 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#8E8E93] text-[18px]">payments</span>
                    <p className="text-[14px] font-semibold text-[#3A3A3C]">$9.80</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-red-500 text-[18px]">schedule</span>
                    <p className="text-[14px] font-bold text-red-600">Delayed: +17 mins</p>
                  </div>
                </div>
                <button className="w-full bg-white border-2 border-red-500/30 text-red-600 py-3 rounded-xl font-bold text-[15px] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                  Select Minibus Anyway
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
      {/* Global BottomNav is now visible because this route is removed from hideNav in App.tsx */}
    </div>
  );
};

export default RouteComparisonScreen;