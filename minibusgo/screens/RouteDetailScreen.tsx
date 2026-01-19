import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RouteDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showVehicleModal, setShowVehicleModal] = useState(false);

  return (
    <div className="bg-[#f8faf8] min-h-full w-full font-sans text-gray-900 overflow-x-hidden flex flex-col relative">
      {/* Header */}
      <header className="pt-8 px-6 pb-4 bg-white/95 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="size-10 flex items-center justify-center text-gray-900 bg-gray-50 rounded-full hover:bg-gray-100 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-hk-green leading-none text-[#006400]">11M</span>
              <span className="text-xs font-bold text-white bg-[#006400] px-1.5 py-0.5 rounded">GMB</span>
            </div>
            <p className="text-sm font-semibold text-gray-500">Hang Hau ↔ Diamond Hill</p>
          </div>
          <button className="size-10 flex items-center justify-center text-gray-400 bg-gray-50 rounded-full hover:text-hk-yellow transition-colors">
            <span className="material-symbols-outlined">star</span>
          </button>
        </div>
      </header>

      {/* Sub-header Action Bar */}
      <div className="bg-white px-6 py-3 border-b border-gray-100 flex justify-between items-center sticky top-[88px] z-30">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#006400] text-sm">directions_bus</span>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-tight">On your journey?</span>
        </div>
        <button 
          onClick={() => setShowVehicleModal(true)}
          className="bg-[#006400] text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-md shadow-green-900/20 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-base">person_pin_circle</span>
          I'm on board
        </button>
      </div>

      {/* Timeline Content */}
      <main className="px-6 pt-6 pb-32 relative flex-1 bg-[#f8faf8]">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-1 bg-gray-200"></div>

          {/* Stop 1 */}
          <div className="flex items-start gap-6 mb-8 relative">
            <div className="mt-1.5 flex flex-col items-center z-10">
              <div className="size-3 rounded-full bg-gray-300 border-2 border-white"></div>
            </div>
            <div className="flex-1 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-gray-400">Hang Hau Station</h4>
                <p className="text-xs font-medium text-gray-400">Terminus</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-gray-400">Departed</span>
              </div>
            </div>
          </div>

          {/* Stop 2 */}
          <div className="flex items-start gap-6 mb-8 relative">
            <div className="mt-1.5 flex flex-col items-center z-10">
              <div className="size-3 rounded-full bg-gray-300 border-2 border-white"></div>
            </div>
            <div className="flex-1 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-gray-400">Hau Tak Estate</h4>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-gray-400">12:44</span>
              </div>
            </div>
          </div>

          {/* Stop 3 (Active / Closest) */}
          <div className="flex items-start gap-6 mb-8 relative">
            <div className="mt-6 flex flex-col items-center z-10">
              <div className="size-4 bg-[#006400] border-4 border-[#006400]/30 rounded-full"></div>
            </div>
            <div className="flex-1">
              <div className="bg-white rounded-3xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-green-900/10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined text-[#006400] text-sm">my_location</span>
                      <span className="text-[10px] font-black text-[#006400] uppercase tracking-tighter">Closest to you</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-tight text-gray-900">Diamond Hill Stn</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm font-medium text-gray-500">150m away</span>
                      <span className="size-1 bg-gray-300 rounded-full"></span>
                      <span className="text-sm font-medium text-gray-500">2 mins walk</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="px-2 py-0.5 rounded bg-[#006400]/10 text-[#006400] font-bold text-xs mb-1">4 min</div>
                    <p className="text-[10px] font-bold text-gray-400">8 seats</p>
                  </div>
                </div>
                <button 
                    onClick={() => navigate('/station/diamond-hill')}
                    className="w-full bg-[#006400] text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-900/20 active:scale-[0.98] transition-transform"
                >
                  <span className="material-symbols-outlined text-xl">directions_walk</span>
                  Navigate to Stop
                </button>
              </div>
            </div>
          </div>

          {/* Stop 4 */}
          <div className="flex items-start gap-6 mb-8 relative">
            <div className="mt-1.5 flex flex-col items-center z-10">
              <div className="size-3 rounded-full bg-gray-300 border-2 border-white"></div>
            </div>
            <div className="flex-1 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-gray-700">Lung Cheung Road</h4>
              </div>
              <div className="text-right">
                <div className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-bold text-xs">12 min</div>
              </div>
            </div>
          </div>

          {/* Stop 5 */}
          <div className="flex items-start gap-6 mb-8 relative">
            <div className="mt-1.5 flex flex-col items-center z-10">
              <div className="size-3 rounded-full bg-gray-300 border-2 border-white"></div>
            </div>
            <div className="flex-1 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-gray-700">Sze Mei Street</h4>
              </div>
              <div className="text-right">
                <div className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-bold text-xs">18 min</div>
              </div>
            </div>
          </div>

          {/* Stop 6 (Destination) */}
          <div className="flex items-start gap-6 mb-8 relative">
            <div className="mt-1.5 flex flex-col items-center z-10">
              <div className="size-3 rounded-full bg-gray-300 border-2 border-white"></div>
            </div>
            <div className="flex-1 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-gray-700">Diamond Hill PTI</h4>
                <p className="text-xs font-medium text-gray-500">Destination</p>
              </div>
              <div className="text-right">
                <div className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-bold text-xs">22 min</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Vehicle Selection Modal */}
      {showVehicleModal && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-12 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-[32px] p-6 shadow-2xl animate-scale-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-gray-900">Select Vehicle</h3>
              <button 
                onClick={() => setShowVehicleModal(false)}
                className="size-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-6 font-medium">Which minibus are you currently on?</p>
            <div className="space-y-3">
              {['AB 1234', 'CD 5678', 'EF 9012'].map((plate, index) => (
                <button 
                  key={plate}
                  onClick={() => setShowVehicleModal(false)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-colors ${index === 0 ? 'border-[#006400]/10 bg-[#006400]/5' : 'border-gray-100 hover:border-green-100'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`size-10 ${index === 0 ? 'bg-[#006400]' : 'bg-gray-100'} ${index === 0 ? 'text-white' : 'text-gray-400'} rounded-xl flex items-center justify-center`}>
                      <span className="material-symbols-outlined">directions_bus</span>
                    </div>
                    <span className="text-lg font-bold tracking-tight text-gray-900">{plate}</span>
                  </div>
                  {index === 0 && <span className="material-symbols-outlined text-[#006400]">check_circle</span>}
                </button>
              ))}
            </div>
            <button 
              onClick={() => {
                  setShowVehicleModal(false);
                  navigate('/onboard');
              }}
              className="w-full mt-6 bg-[#006400] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-green-900/20 active:scale-95 transition-transform"
            >
              Confirm Journey
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteDetailScreen;