import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OnBoardScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showVehicleModal, setShowVehicleModal] = useState(true);
  const [showCapacityModal, setShowCapacityModal] = useState(false);
  const [capacity, setCapacity] = useState(2);

  return (
    <div className="h-full w-full relative bg-gray-100 flex flex-col overflow-hidden">
      {/* Background Map Simulation */}
      <div 
        className="absolute inset-0 z-0 opacity-60"
        style={{
             backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfMEr_b79PtfJ9TeQ2d5VvoTD-k2c74BtmhSP47gAolYI7VfzLCyH73Fhj2bwTnn0GtlrL43bj0RQAIdx0czkG8WS7ZcuKb9f-Tgx7DIJ-CY7Du6F1zz5VMVDjxaX9sC1HEJFcwOGR41tgXojLMvUKmcR4R-Eu8BrwRkRveqrcbEZAHxzADb_09F5MQX-WdgXT1iZzV2YBow6gSFeUmG3_OzlLkHv6dbwCtIB0NzwFBxSxvFaL8B30xc5tJWwLTzZ9H9l8t8LwLCNN")',
             backgroundSize: 'cover',
             backgroundPosition: 'center',
        }}
      ></div>

      {/* Header Info */}
      <div className="absolute top-4 left-4 right-4 z-10">
         <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="size-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-gray-600">directions_bus</span>
               </div>
               <div>
                  <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest">On-board Status</p>
                  <p className="text-lg font-black text-gray-900 leading-none">Minibus 11M</p>
               </div>
            </div>
            <button 
               onClick={() => setShowCapacityModal(true)}
               className="bg-primary text-white text-xs font-bold px-3 py-2 rounded-lg shadow-md active:scale-95 transition-transform"
            >
               Report Capacity
            </button>
         </div>
      </div>

      {/* Main Map Area (Simulation of route line) */}
      <div className="flex-1 relative z-0">
          {/* Simulated Route Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 0}}>
             <path d="M 80 -50 L 100 200 L 200 400 L 300 600" fill="none" stroke="#006400" strokeWidth="8" strokeLinecap="round" />
          </svg>
          
          {/* User Location Marker */}
          <div className="absolute top-[40%] left-[28%] bg-primary/20 p-2 rounded-full animate-pulse">
             <div className="bg-white p-1 rounded-full shadow-lg">
                <div className="size-8 bg-primary rounded-full flex items-center justify-center text-white">
                   <span className="material-symbols-outlined text-sm">person</span>
                </div>
             </div>
          </div>
          
          {/* Station Markers */}
          <div className="absolute top-[20%] left-[22%] bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-md flex items-center gap-2">
             <div className="text-left">
                <p className="text-xs font-bold text-gray-900">Diamond Hill PTI</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-500">
                   <span className="material-symbols-outlined text-[10px]">directions_bus</span>
                   TERMINAL
                </div>
             </div>
             <div className="bg-hk-blue text-white text-[10px] font-bold px-1.5 py-0.5 rounded">11M</div>
          </div>
      </div>

      {/* Bottom Sheet Controller */}
      <div className="bg-white/85 backdrop-blur-2xl border-t border-white/50 rounded-t-[32px] shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-20 pb-8 relative">
         <div className="w-12 h-1.5 bg-gray-300/50 rounded-full mx-auto mt-3 mb-4"></div>
         
         <div className="px-6 flex items-center gap-4">
             <div className="size-14 rounded-full bg-green-50 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">map</span>
             </div>
             <div className="flex-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Next Stop</p>
                <h3 className="text-lg font-bold text-gray-900">San Po Kong (Tsz Wan Shan)</h3>
             </div>
             <div className="text-right">
                <p className="text-xl font-black text-primary">4 min</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Estimated</p>
             </div>
         </div>
         
         <div className="mx-6 mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="w-[30%] h-full bg-primary rounded-full"></div>
         </div>
         
         <div className="mt-4 px-6 flex justify-between items-center">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
               <span className="material-symbols-outlined text-lg">airline_seat_recline_normal</span>
               5 seats available
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Swipe up for trip details</span>
         </div>
      </div>

      {/* --- MODAL: SELECT VEHICLE --- */}
      {showVehicleModal && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
           <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-fade-in-up">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold text-gray-900">Select Your Vehicle</h2>
                 <button onClick={() => setShowVehicleModal(false)} className="bg-gray-100 p-1 rounded-full text-gray-500">
                    <span className="material-symbols-outlined">close</span>
                 </button>
              </div>
              
              <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar py-1">
                 {['AB 1234', 'CD 5678', 'EF 9012'].map((plate, idx) => (
                    <button key={idx} className={`px-4 py-2 rounded-xl border-2 font-bold whitespace-nowrap ${idx === 0 ? 'border-primary text-primary bg-green-50' : 'border-gray-200 text-gray-600'}`}>
                       {plate}
                    </button>
                 ))}
              </div>

              <input 
                type="text" 
                placeholder="Or enter license plate manually"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none mb-6"
              />

              <button 
                 onClick={() => setShowVehicleModal(false)}
                 className="w-full bg-primary text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98]"
              >
                 Confirm
              </button>
           </div>
        </div>
      )}

      {/* --- MODAL: REPORT CAPACITY --- */}
      {showCapacityModal && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl animate-fade-in">
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <div className="flex items-center gap-2 mb-1">
                       <div className="bg-primary text-white text-xs font-bold px-1.5 py-0.5 rounded">11M</div>
                       <span className="font-bold text-gray-900">To Diamond Hill Station</span>
                    </div>
                    <p className="text-xs text-gray-500">Currently at Hang Hau Village • Plate: AB 1234</p>
                 </div>
                 <button onClick={() => setShowCapacityModal(false)} className="text-gray-400 hover:text-gray-600">
                    <span className="material-symbols-outlined">close</span>
                 </button>
              </div>

              <div className="bg-green-50 text-green-800 text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-2 mb-6">
                 <span className="material-symbols-outlined text-sm">navigation</span>
                 NEXT STOP: CHOI HUNG STATION
              </div>

              <h3 className="text-center font-bold text-gray-900 mb-1">How many empty seats?</h3>
              <p className="text-center text-xs text-gray-500 mb-6">Based on your observation</p>

              <div className="flex items-center justify-center gap-6 mb-8">
                  <button 
                    onClick={() => setCapacity(Math.max(0, capacity - 1))}
                    className="size-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-400 font-bold text-2xl active:bg-gray-50"
                  >
                     -
                  </button>
                  <div className="flex flex-col items-center w-16">
                     <span className="text-5xl font-black text-primary">{capacity}</span>
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mt-1">Empty</span>
                  </div>
                  <button 
                     onClick={() => setCapacity(capacity + 1)}
                     className="size-12 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-lg shadow-primary/30 active:scale-95 transition-transform"
                  >
                     +
                  </button>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-6">
                 {[0, 2, 5].map(num => (
                    <button key={num} onClick={() => setCapacity(num)} className="border border-green-200 bg-green-50/50 text-green-700 text-xs font-bold py-2 rounded-lg active:bg-green-100">{num === 5 ? '5+ Seats' : `${num} Seats`}</button>
                 ))}
              </div>
              <button className="w-full border border-gray-200 text-gray-500 text-xs font-bold py-2 rounded-lg mb-6">Full House</button>

              <button 
                 onClick={() => setShowCapacityModal(false)}
                 className="w-full bg-primary text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98]"
              >
                 <span className="material-symbols-outlined text-lg">send</span>
                 Submit Capacity Report
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default OnBoardScreen;