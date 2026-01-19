import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ROUTES = [
  { id: '11M', number: '11M', dest: 'Diamond Hill Station' },
  { id: '1A', number: '1A', dest: 'Sai Kung Pier' },
  { id: '101M', number: '101M', dest: 'Tseung Kwan O' },
  { id: '20B', number: '20B', dest: 'Tai Po Market' },
];

const ReportScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'station' | 'onboard'>('station');
  const [selectedRouteId, setSelectedRouteId] = useState('11M');
  const [count, setCount] = useState(12); // For Station
  const [seats, setSeats] = useState(2);    // For Onboard
  const [rewardVisible, setRewardVisible] = useState(false);
  
  // Vehicle Selection State
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [vehiclePlate, setVehiclePlate] = useState('AB 1234');
  
  // Cooldown Logic
  const COOLDOWN_DURATION = 10;
  const [cooldown, setCooldown] = useState(0);

  // Handle initial tab state from navigation
  useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location]);

  // Countdown Timer Effect
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => {
        setCooldown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleTabChange = (tab: 'station' | 'onboard') => {
    if (tab === 'onboard') {
        const isBoarded = localStorage.getItem('minibus_boarded') === 'true';
        if (!isBoarded) {
            navigate('/boarding-status');
            return;
        }
    }
    setActiveTab(tab);
  };

  const handleSubmit = () => {
    if (cooldown > 0) return; // Prevent submission during cooldown

    setRewardVisible(true);
    setCooldown(COOLDOWN_DURATION); // Start 10s cooldown

    // Hide reward popup after 2s, but stay on screen to show countdown
    setTimeout(() => {
        setRewardVisible(false);
        // navigate(-1); // Removed navigation to show the countdown effect as requested
    }, 2000);
  };

  return (
    <div className="bg-white h-full w-full relative flex flex-col font-sans text-[#101810] overflow-hidden">
        <style>{`
            .modal-blur-bg {
                backdrop-filter: blur(8px);
                background-color: rgba(0, 0, 0, 0.4);
            }
        `}</style>
        {/* Background Image */}
        <div className="fixed inset-0 z-0">
            <div 
                className="w-full h-full bg-center bg-no-repeat bg-cover opacity-10 grayscale-[50%]" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6IpvvaxkWPmcZiigVlAFxPKFxoqkpXe9brvUxoqC8MnMsf-QWI6XpH83Evz3x8eEwrLoMFngSELmBhuwGzya6ej9FdK0bCuwBTIu4v7VQbWvrq_Yt-s9DCKe7YfpXL58XzqVid-YC-Z7mJ3leQ7BK4YBsLe9GpxbtSgIeWRginhK1mYjMjfnmRdAtlIPNFBM_NBtD7oKuKCCgArC2XJIBkS1mIcDyG_8FJwWDZjoPD0qWA-lAQ8yTImT7xUZOvLh2FIZ6FQFMo7M7")'}}
            ></div>
        </div>

        <div className="relative z-10 flex flex-col h-full">
            {/* Top Reward Banner */}
            <div className="bg-[#FFD700]/20 border-b border-[#FFD700]/30 py-3 px-4 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[#B8860B] fill-1 text-xl material-symbols-filled">monetization_on</span>
                <span className="text-[#8B6508] text-sm font-bold">Report now to earn 10 points!</span>
            </div>

            {/* Header */}
            <div className="flex items-center bg-white/90 backdrop-blur-md p-4 justify-between sticky top-0 z-20 border-b border-gray-100">
                <button 
                    onClick={() => navigate(-1)}
                    className="text-primary flex size-10 shrink-0 items-center justify-start cursor-pointer"
                >
                    <span className="material-symbols-outlined font-bold">close</span>
                </button>
                <div className="flex flex-col items-center flex-1 text-center">
                    <h2 className="text-[#101810] text-base font-bold leading-tight">Crowd Reporting</h2>
                    {activeTab === 'onboard' && (
                        <p className="text-primary text-[10px] font-bold uppercase tracking-widest">Live Trip</p>
                    )}
                    {activeTab === 'station' && (
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">At Location</p>
                    )}
                </div>
                <div className="flex w-10 items-center justify-end">
                    <span className="material-symbols-outlined text-primary">info</span>
                </div>
            </div>

            {/* Segmented Control */}
            <div className="px-4 py-3 bg-white/80 backdrop-blur-sm sticky top-[73px] z-20 border-b border-gray-100">
                <div className="bg-[rgba(118,118,128,0.12)] p-0.5 rounded-[9px] flex w-full relative">
                    <button 
                        onClick={() => handleTabChange('station')}
                        className={`flex-1 py-1.5 text-sm font-bold transition-all ${activeTab === 'station' ? 'text-primary bg-white rounded-[7px] shadow-sm' : 'text-gray-500 font-semibold'}`}
                    >
                        At Station
                    </button>
                    <button 
                        onClick={() => handleTabChange('onboard')}
                        className={`flex-1 py-1.5 text-sm font-bold transition-all ${activeTab === 'onboard' ? 'text-primary bg-white rounded-[7px] shadow-sm' : 'text-gray-500 font-semibold'}`}
                    >
                        On Board
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4 pb-32">
                {activeTab === 'onboard' ? (
                    <>
                        {/* Vehicle Card */}
                        <div className="bg-white/95 border border-primary/10 rounded-xl p-4 shadow-sm backdrop-blur-sm">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary text-white w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold shrink-0">11M</div>
                                <div className="flex flex-col flex-1">
                                    <p className="text-[#101810] text-md font-bold leading-tight mb-0.5">To Diamond Hill Station</p>
                                    <div className="flex flex-wrap items-center gap-x-2 text-gray-500 text-xs font-medium">
                                        <span>Currently at Hang Hau Village</span>
                                        <span className="text-gray-300">•</span>
                                        <div className="flex items-center gap-1">
                                            <span className="text-primary font-semibold">Plate: {vehiclePlate}</span>
                                            <button 
                                                onClick={() => setShowVehicleModal(true)}
                                                className="flex items-center justify-center p-0.5 hover:bg-black/5 rounded active:scale-95 transition-transform"
                                            >
                                                <span className="material-symbols-outlined text-[16px] text-gray-400">edit</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 mt-2 bg-primary/5 px-2 py-1 rounded w-fit">
                                        <span className="material-symbols-outlined text-primary text-[14px]">near_me</span>
                                        <p className="text-primary text-[11px] font-bold uppercase tracking-tight">Next Stop: Choi Hung Station</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Capacity Status Card */}
                        <div className="bg-white/95 border border-primary/10 rounded-xl p-5 shadow-sm backdrop-blur-sm">
                            <div className="flex justify-between items-end mb-2">
                                <h3 className="text-sm font-bold text-[#101810]">Vehicle Capacity</h3>
                                <span className="text-xs font-bold text-red-600">14/16 seats occupied</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden">
                                <div className="bg-red-500 h-full rounded-full" style={{width: '87.5%'}}></div>
                            </div>
                            <div className="flex items-center gap-1.5 text-red-600">
                                <span className="material-symbols-outlined text-sm font-bold material-symbols-filled">warning</span>
                                <span className="text-xs font-bold">Capacity Alert: Almost Full</span>
                            </div>
                        </div>

                        {/* Input Card */}
                        <div className="bg-white/95 border border-primary/10 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center backdrop-blur-sm">
                            <h4 className="text-[#101810] text-lg font-bold mb-1">How many empty seats?</h4>
                            <p className="text-gray-500 text-sm mb-8 italic">Based on your observation</p>
                            
                            <div className="flex items-center gap-8">
                                <button 
                                    onClick={() => setSeats(Math.max(0, seats - 1))}
                                    className="w-14 h-14 rounded-xl border-2 border-primary flex items-center justify-center text-primary hover:bg-primary/5 active:bg-primary/10 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-3xl font-bold">remove</span>
                                </button>
                                <div className="flex flex-col items-center min-w-[60px]">
                                    <span className="text-6xl font-black text-primary">{seats}</span>
                                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Empty</span>
                                </div>
                                <button 
                                    onClick={() => setSeats(seats + 1)}
                                    className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg hover:bg-[#004d00] active:scale-95 transition-all"
                                >
                                    <span className="material-symbols-outlined text-3xl font-bold">add</span>
                                </button>
                            </div>

                            <div className="mt-8 flex flex-wrap justify-center gap-2 w-full">
                                <button onClick={() => setSeats(0)} className="flex-1 min-w-[80px] px-2 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50">0 Seats</button>
                                <button onClick={() => setSeats(2)} className="flex-1 min-w-[80px] px-2 py-2.5 rounded-lg border-2 border-primary bg-primary/5 text-xs font-bold text-primary">2 Seats</button>
                                <button onClick={() => setSeats(5)} className="flex-1 min-w-[80px] px-2 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50">5+ Seats</button>
                                <button onClick={() => setSeats(0)} className="flex-1 min-w-[80px] px-2 py-2.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50">Full House</button>
                            </div>
                        </div>
                    </>
                ) : (
                    /* Station Tab Content (Simplified matching style) */
                    <div className="bg-white/95 border border-primary/10 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center backdrop-blur-sm animate-fade-in">
                        <div className="w-full mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 text-left">Select Route</h3>
                            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                                {ROUTES.map((route) => (
                                <button 
                                    key={route.id}
                                    onClick={() => setSelectedRouteId(route.id)}
                                    className={`px-4 py-2 rounded-lg font-bold text-xs whitespace-nowrap transition-colors ${selectedRouteId === route.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}
                                >
                                    {route.number}
                                </button>
                                ))}
                            </div>
                        </div>

                        <h4 className="text-[#101810] text-lg font-bold mb-1">How many people are in line?</h4>
                        <p className="text-gray-500 text-sm mb-8 italic">Include yourself in the count</p>
                        
                        <div className="flex items-center gap-8 mb-8">
                            <button 
                                onClick={() => setCount(Math.max(0, count - 1))}
                                className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-800 hover:bg-gray-200 transition-colors"
                            >
                                <span className="material-symbols-outlined text-3xl font-bold">remove</span>
                            </button>
                            <div className="flex flex-col items-center min-w-[80px]">
                                <span className="text-6xl font-black text-[#101810]">{count}</span>
                                <span className="text-[12px] uppercase font-bold text-gray-400 tracking-wider mt-1">Commuters</span>
                            </div>
                            <button 
                                onClick={() => setCount(count + 1)}
                                className="w-16 h-16 rounded-2xl bg-[#006400] flex items-center justify-center text-white shadow-lg hover:bg-[#004d00] active:scale-95 transition-all"
                            >
                                <span className="material-symbols-outlined text-3xl font-bold">add</span>
                            </button>
                        </div>
                        
                        {/* Quick Select Buttons */}
                        <div className="w-full">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Select</p>
                            <div className="flex gap-3">
                                <button 
                                    onClick={() => setCount(2)}
                                    className="flex-1 py-4 px-2 rounded-xl border border-green-100 bg-green-50/50 text-green-700 flex flex-col items-center justify-center gap-1 active:bg-green-100 transition-colors"
                                >
                                    <span className="text-xl font-bold leading-none">0-5</span>
                                    <span className="text-[10px] font-bold uppercase tracking-wide">Empty</span>
                                </button>
                                <button 
                                    onClick={() => setCount(10)}
                                    className="flex-1 py-4 px-2 rounded-xl border border-blue-100 bg-blue-50/50 text-blue-700 flex flex-col items-center justify-center gap-1 active:bg-blue-100 transition-colors"
                                >
                                    <span className="text-xl font-bold leading-none">10</span>
                                    <span className="text-[10px] font-bold uppercase tracking-wide">Medium</span>
                                </button>
                                <button 
                                    onClick={() => setCount(25)}
                                    className="flex-1 py-4 px-2 rounded-xl border border-red-100 bg-red-50/50 text-red-700 flex flex-col items-center justify-center gap-1 active:bg-red-100 transition-colors"
                                >
                                    <span className="text-xl font-bold leading-none">20+</span>
                                    <span className="text-[10px] font-bold uppercase tracking-wide">Crowded</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Bottom Bar */}
            <div className="p-6 bg-white/95 backdrop-blur-lg border-t border-gray-100 absolute bottom-0 w-full z-30 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center justify-center gap-2 mb-1">
                        <span className="material-symbols-outlined text-[#B8860B] fill-1 text-xl material-symbols-filled">monetization_on</span>
                        <span className="text-[#8B6508] text-sm font-bold">Earn 10 points for this report</span>
                    </div>
                    
                    <button 
                        onClick={handleSubmit}
                        disabled={cooldown > 0}
                        className={`w-full py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all overflow-hidden relative ${
                            cooldown > 0 
                            ? 'bg-gray-200 cursor-not-allowed text-gray-500' 
                            : 'bg-primary hover:bg-[#004d00] text-white active:scale-[0.98]'
                        }`}
                    >
                        {/* Animated Progress Background during Cooldown */}
                        {cooldown > 0 && (
                             <div 
                                className="absolute inset-0 bg-gray-300 z-0 transition-all duration-1000 ease-linear"
                                style={{ width: `${(cooldown / COOLDOWN_DURATION) * 100}%` }}
                             />
                        )}

                        <div className="relative z-10 flex items-center gap-2 font-bold">
                            {cooldown > 0 ? (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-[20px]">hourglass_top</span>
                                    <span>Next report in {cooldown}s</span>
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">send</span>
                                    {activeTab === 'onboard' ? 'Submit Capacity Report' : 'Submit Crowd Report'}
                                </>
                            )}
                        </div>
                    </button>

                    <p className="text-center text-[10px] text-gray-400 mt-1">
                        Helping 12 other commuters with real-time data.
                    </p>
                </div>
            </div>
        </div>

        {/* Reward Popup */}
        {rewardVisible && (
           <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
               <div className="bg-gray-900/90 backdrop-blur-xl text-white pl-4 pr-6 py-3 rounded-full shadow-2xl flex items-center gap-4 animate-scale-up border border-white/10">
                  <div className="size-10 rounded-full bg-gradient-to-br from-[#FFD700] to-orange-400 flex items-center justify-center text-white shadow-lg">
                     <span className="material-symbols-outlined text-[20px] material-symbols-filled">monetization_on</span>
                  </div>
                  <div>
                     <p className="text-[15px] font-black leading-none mb-0.5">+10 Points</p>
                     <p className="text-[11px] font-bold text-gray-300 uppercase tracking-wide">Report Submitted</p>
                  </div>
               </div>
           </div>
        )}

        {/* SELECT VEHICLE MODAL */}
        {showVehicleModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 modal-blur-bg animate-fade-in">
                <div className="bg-white w-full max-w-[340px] rounded-[32px] p-6 shadow-2xl relative overflow-hidden animate-scale-up">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-[#101810]">Select Your Vehicle</h3>
                        <button 
                            onClick={() => setShowVehicleModal(false)}
                            className="size-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                        >
                            <span className="material-symbols-outlined text-xl">close</span>
                        </button>
                    </div>
                    
                    {/* Plate Options */}
                    <div className="flex flex-wrap gap-3 mb-6">
                         {['AB 1234', 'CD 5678', 'EF 9012'].map(plate => (
                            <button
                                key={plate}
                                onClick={() => setVehiclePlate(plate)}
                                className={`px-5 py-2.5 rounded-full font-bold text-sm border-2 transition-colors ${
                                    vehiclePlate === plate
                                    ? 'border-primary text-primary bg-white'
                                    : 'border-gray-200 text-gray-500 bg-white hover:border-gray-300'
                                }`}
                            >
                                {plate}
                            </button>
                         ))}
                    </div>

                    {/* Manual Input */}
                     <div className="mb-6">
                        <input 
                            type="text" 
                            placeholder="Or enter license plate manually"
                            className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        />
                     </div>

                    {/* Confirm Button */}
                    <button 
                        onClick={() => setShowVehicleModal(false)}
                        className="w-full bg-[#006400] text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-primary/20 active:scale-[0.97] transition-all"
                    >
                        Confirm
                    </button>
                </div>
            </div>
        )}
    </div>
  );
};

export default ReportScreen;