import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BoardingStatusScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('11M');
  const [selectedVehicle, setSelectedVehicle] = useState('AB 1234');

  const routes = ['11M', '10A', '23B', '16S', '501K'];
  const vehicles = ['AB 1234', 'CD 5678', 'EF 9012'];

  const handleConfirm = () => {
    // Set boarded status to true immediately upon confirming the journey
    localStorage.setItem('minibus_boarded', 'true');
    // Navigate to Report Screen with 'onboard' tab pre-selected
    navigate('/report', { state: { tab: 'onboard' } });
  };

  return (
    <div className="bg-white h-full w-full flex flex-col font-sans text-[#101810] relative">
      <style>{`
        .modal-blur-bg {
            backdrop-filter: blur(8px);
            background-color: rgba(0, 0, 0, 0.4);
        }
        .scroll-indicator::after {
            content: '';
            position: absolute;
            right: 0;
            top: 0;
            bottom: 0;
            width: 40px;
            background: linear-gradient(to right, transparent, rgba(255,255,255,0.9));
            pointer-events: none;
        }
      `}</style>

      <div className="flex flex-col h-full">
        {/* Header */}
        <header className="flex items-center bg-white/90 backdrop-blur-md p-4 justify-between sticky top-0 z-20 shrink-0">
          <button 
            onClick={() => navigate('/')}
            className="text-primary flex size-10 shrink-0 items-center justify-start cursor-pointer"
          >
            <span className="material-symbols-outlined font-bold">arrow_back_ios</span>
          </button>
          <div className="flex flex-col items-center flex-1 text-center">
            <h2 className="text-[#101810] text-base font-bold leading-tight">Boarding Status</h2>
          </div>
          <div className="flex w-10 items-center justify-end">
            <span className="material-symbols-outlined text-primary">help_outline</span>
          </div>
        </header>

        {/* Segmented Control */}
        <div className="px-4 py-3 bg-white/80 backdrop-blur-sm sticky top-[60px] z-20 border-b border-gray-100 shrink-0">
          <div className="bg-[rgba(118,118,128,0.12)] p-0.5 rounded-[9px] flex w-full relative">
            <button 
                onClick={() => navigate('/report', { state: { tab: 'station' } })}
                className="flex-1 py-1.5 text-sm font-semibold text-gray-500"
            >
                At Station
            </button>
            <button className="flex-1 py-1.5 text-sm font-bold text-primary bg-white rounded-[7px] shadow-sm">
                On Board
            </button>
          </div>
        </div>

        {/* Main Content - Scrollable Area */}
        <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center px-6 py-8 w-full">
          <div className="w-full max-w-[280px] mb-8 relative perspective-1000 shrink-0">
            <div className="relative aspect-[4/3] flex items-center justify-center">
              <div 
                className="w-64 h-40 bg-contain bg-center bg-no-repeat transition-transform duration-700 hover:scale-105" 
                style={{
                    backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6IpvvaxkWPmcZiigVlAFxPKFxoqkpXe9brvUxoqC8MnMsf-QWI6XpH83Evz3x8eEwrLoMFngSELmBhuwGzya6ej9FdK0bCuwBTIu4v7VQbWvrq_Yt-s9DCKe7YfpXL58XzqVid-YC-Z7mJ3leQ7BK4YBsLe9GpxbtSgIeWRginhK1mYjMjfnmRdAtlIPNFBM_NBtD7oKuKCCgArC2XJIBkS1mIcDyG_8FJwWDZjoPD0qWA-lAQ8yTImT7xUZOvLh2FIZ6FQFMo7M7")',
                    opacity: 0.9
                }}
              ></div>
              <div className="absolute inset-0 bg-primary/5 rounded-full -z-10 blur-3xl"></div>
            </div>
          </div>
          <div className="text-center max-w-xs space-y-3 shrink-0">
            <h1 className="text-2xl font-bold text-gray-900">Ready for your journey?</h1>
            <p className="text-gray-500 text-base leading-relaxed">
                Let us know if you have boarded to help others find the best ride.
            </p>
          </div>
        </main>

        {/* Bottom Section - Fixed at bottom of the flex container */}
        <div className="p-6 bg-white/95 backdrop-blur-lg border-t border-gray-100 shrink-0 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-50 rounded-full border border-yellow-200">
              <span className="material-symbols-outlined text-[#B8860B] text-lg material-symbols-filled">monetization_on</span>
              <span className="text-[#8B6508] text-xs font-bold">Earn points for sharing real-time info</span>
            </div>
            <button 
                onClick={() => setShowModal(true)}
                className="w-full bg-primary hover:bg-[#004d00] text-white text-lg font-bold py-5 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2 transition-all active:scale-[0.97]"
            >
              <span className="material-symbols-outlined">directions_bus</span>
              I have boarded
            </button>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 modal-blur-bg animate-fade-in">
            <div className="bg-white w-full max-w-[360px] rounded-[32px] p-6 shadow-2xl relative overflow-hidden animate-scale-up">
                <button 
                    onClick={() => setShowModal(false)}
                    className="absolute top-4 right-4 z-10 size-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                >
                    <span className="material-symbols-outlined text-xl">close</span>
                </button>
                
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#101810] pt-2">Confirm Your Journey</h3>
                    
                    {/* Select Route */}
                    <div className="space-y-2 relative">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Route</label>
                        <div className="scroll-indicator relative w-full">
                            <div className="flex gap-3 overflow-x-auto hide-scrollbar py-1 pr-12 snap-x snap-mandatory">
                                {routes.map(route => (
                                    <button 
                                        key={route}
                                        onClick={() => setSelectedRoute(route)}
                                        className={`shrink-0 w-[72px] h-[44px] snap-start flex items-center justify-center rounded-xl font-bold border-2 transition-colors ${
                                            selectedRoute === route 
                                            ? 'bg-primary text-white border-primary' 
                                            : 'bg-white text-gray-700 border-gray-100'
                                        }`}
                                    >
                                        {route}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {/* Dots indicator */}
                        <div className="flex gap-1 justify-start mt-1 px-1">
                            <div className="w-1.5 h-1 bg-primary rounded-full"></div>
                            <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                            <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                        </div>
                    </div>
                    
                    {/* Select Vehicle */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Vehicle</label>
                        <div className="flex flex-wrap gap-2">
                            {vehicles.map(vehicle => (
                                <button 
                                    key={vehicle}
                                    onClick={() => setSelectedVehicle(vehicle)}
                                    className={`flex-1 min-w-[90px] px-3 py-3 border-2 rounded-2xl font-bold text-center transition-colors ${
                                        selectedVehicle === vehicle
                                        ? 'border-primary text-primary bg-white'
                                        : 'border-gray-100 text-gray-700 bg-white'
                                    }`}
                                >
                                    {vehicle}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* Manual Input */}
                    <div className="space-y-2">
                        <div className="relative">
                            <input 
                                className="w-full px-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl text-sm focus:outline-none focus:border-primary/50 text-gray-700 placeholder:text-gray-400" 
                                placeholder="Or enter license plate manually" 
                                type="text"
                            />
                        </div>
                    </div>
                    
                    {/* Confirm Button */}
                    <button 
                        onClick={handleConfirm}
                        className="w-full bg-[#006400] hover:bg-[#004d00] text-white text-lg font-bold py-5 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.97] mt-2"
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default BoardingStatusScreen;