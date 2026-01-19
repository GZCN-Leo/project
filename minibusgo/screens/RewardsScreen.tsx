import React from 'react';
import { useNavigate } from 'react-router-dom';

const RewardsScreen: React.FC = () => {
  const navigate = useNavigate();

  const rewards = [
    { 
      id: '1', 
      title: 'Coffee Voucher', 
      points: 500, 
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80', 
      active: true, 
      desc: 'Artisan Coffee' 
    },
    { 
      id: '2', 
      title: 'Transport $20 Credit', 
      points: 800, 
      image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=600&q=80', 
      active: true, 
      desc: 'MTR / Bus' 
    },
    { 
      id: '3', 
      title: 'Premium Plan', 
      points: 2000, 
      image: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=600&q=80', 
      active: false, 
      desc: '1 Month' 
    },
    { 
      id: '4', 
      title: 'HK$50 Gift Card', 
      points: 1200, 
      image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80', 
      active: true, 
      desc: 'Supermarket' 
    },
    { 
      id: '5', 
      title: 'Cinema Ticket', 
      points: 3500, 
      image: 'https://images.unsplash.com/photo-1517604931442-710c8ef5ad25?auto=format&fit=crop&w=600&q=80', 
      active: false, 
      desc: 'Broadway' 
    },
    { 
      id: '6', 
      title: 'Monthly Bus Pass', 
      points: 5000, 
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80', 
      active: false, 
      desc: 'Travel' 
    },
  ];

  return (
    <div className="h-full w-full bg-bg-light flex flex-col">
       <header className="flex items-center justify-between px-4 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-100">
          <div className="flex items-center gap-2">
             <button onClick={() => navigate('/profile')} className="size-10 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors">
                <span className="material-symbols-outlined text-gray-800">arrow_back_ios_new</span>
             </button>
             <h1 className="text-xl font-bold text-gray-900">Redeem Rewards</h1>
          </div>
          <div className="bg-green-100 text-primary px-3 py-1.5 rounded-full flex items-center gap-1">
             <span className="material-symbols-outlined text-sm material-symbols-filled">monetization_on</span>
             <span className="text-xs font-black">1,250</span>
          </div>
       </header>

       <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 gap-4">
             {rewards.map((reward) => (
                <div key={reward.id} className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex flex-col h-full">
                   <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-gray-100">
                      <img src={reward.image} className={`w-full h-full object-cover ${!reward.active ? 'grayscale opacity-70' : ''}`} alt={reward.title} />
                      {!reward.active && (
                         <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <span className="bg-gray-800/90 text-white text-[10px] font-bold px-2 py-1 rounded-md">Insufficient Points</span>
                         </div>
                      )}
                   </div>
                   
                   <div className="flex-1">
                      <h3 className="text-sm font-bold text-gray-900 leading-tight mb-1">{reward.title}</h3>
                      <p className="text-xs font-bold text-primary mb-3">{reward.points.toLocaleString()} Points</p>
                   </div>
                   
                   <button 
                     disabled={!reward.active}
                     onClick={() => reward.active && navigate(`/rewards/${reward.id}`)}
                     className={`w-full py-2.5 rounded-lg text-xs font-bold transition-colors ${reward.active ? 'bg-primary text-white hover:bg-green-800' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                   >
                      {reward.active ? 'Redeem Now' : 'Redeem Now'}
                   </button>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default RewardsScreen;