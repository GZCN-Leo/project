import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();

  const history = [
    { id: '1', title: 'Reported Crowd', date: 'Today, 08:45 AM', points: 10, type: 'earn', icon: 'campaign' },
    { id: '2', title: 'Points Expired', date: 'Oct 24, 2023', points: -50, type: 'expire', icon: 'money_off' },
    { id: '3', title: 'Daily Commuter Bonus', date: 'Oct 23, 2023', points: 25, type: 'earn', icon: 'directions_bus' },
    { id: '4', title: 'Route Feedback', date: 'Oct 22, 2023', points: 15, type: 'earn', icon: 'rate_review' },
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

      <div className="flex-1 relative z-10 bg-white/85 backdrop-blur-2xl overflow-y-auto h-full w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-2">
           <h1 className="text-2xl font-black text-primary">Profile</h1>
           <button 
             onClick={() => navigate('/settings')}
             className="size-10 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center text-gray-600 hover:bg-white/80 transition-colors shadow-sm"
           >
              <span className="material-symbols-outlined">settings</span>
           </button>
        </div>

        {/* Profile Info */}
        <div className="flex flex-col items-center mb-8">
           <div className="relative mb-4">
              <div className="size-24 rounded-full p-1 bg-white/50 backdrop-blur-sm border-2 border-white shadow-lg overflow-hidden">
                 <img 
                   src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTKtqtw2l6vglMY9adaWZx82PlYs-FgJsCUdvEi54RQ5-O47Q8CL9_7XRIYP8AKJ1BrRxM4QzuoTfbCg1q5LumTDFIcGo5fNuXbxsWSROJ-kre64enO1vVY63f4hXcb7Y7SuB2lJFQ1t5ISoYAxzdIrWkk62U5Su1NciuFbUV6gy2_yxrtCAqBHkmP9YXsBIMQdyjRNhXWJF9BnqyfO083wK-qWBpv753H3rC4L4LgPY5SeZ9NeKmuQluk2R3yivsppj11DuE5cLuB" 
                   alt="Profile" 
                   className="w-full h-full object-cover rounded-full"
                 />
              </div>
           </div>
           <h2 className="text-xl font-bold text-gray-900">Alex Wong</h2>
           <p className="text-xs font-bold text-green-600/80 uppercase tracking-widest mt-1">UID: MBG-8829</p>
        </div>

        {/* Points Card */}
        <div className="px-4 mb-8">
           <div className="bg-gradient-to-br from-primary to-[#004d00] rounded-3xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute -right-10 -top-10 size-40 bg-white/5 rounded-full blur-2xl"></div>
              
              <div className="flex justify-between items-start relative z-10">
                 <div>
                    <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">Total Balance</p>
                    <div className="flex items-baseline gap-2 mb-1">
                       <span className="text-4xl font-black">1,250</span>
                       <span className="text-lg font-medium text-white/80">Points</span>
                    </div>
                    <p className="text-[10px] text-white/60">150 points will expire on 2026-12-31</p>
                 </div>
                 <div className="size-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                    <span className="material-symbols-outlined text-hk-yellow text-3xl material-symbols-filled">monetization_on</span>
                 </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6 relative z-10">
                  <button 
                    onClick={() => navigate('/rewards')}
                    className="flex-1 bg-hk-yellow text-gray-900 font-bold py-3.5 px-2 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-black/10 active:scale-[0.98] transition-transform"
                  >
                     <span className="material-symbols-outlined text-[20px]">inventory_2</span>
                     Redeem
                  </button>
                  <button 
                    onClick={() => navigate('/my-redemptions')} 
                    className="flex-1 bg-white/20 backdrop-blur-md border border-white/10 text-white font-bold py-3.5 px-2 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-black/5 active:scale-[0.98] transition-transform hover:bg-white/30"
                  >
                     <span className="material-symbols-outlined text-[20px]">confirmation_number</span>
                     <span className="text-sm leading-tight text-left">My<br/>Redemptions</span>
                  </button>
              </div>
           </div>
        </div>

        {/* History */}
        <div className="px-4 pb-24">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Points History</h3>
              <button className="text-sm font-bold text-primary">See All</button>
           </div>

           <div className="space-y-3">
              {history.map((item) => (
                 <div key={item.id} className="bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                    <div className={`size-12 rounded-full flex items-center justify-center shrink-0 ${item.type === 'expire' ? 'bg-gray-100/80 text-gray-400' : 'bg-green-50/80 text-primary'}`}>
                       <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                       <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                       <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>
                    </div>
                    <span className={`text-sm font-black ${item.points > 0 ? 'text-primary' : 'text-red-500'}`}>
                       {item.points > 0 ? '+' : ''}{item.points}
                    </span>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;