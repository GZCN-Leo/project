import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StationDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(true);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'add' | 'remove' }>({ 
    show: false, 
    message: '',
    type: 'add' 
  });

  // Handle Toast Timeout
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleToggleFavorite = () => {
    const newState = !isFavorite;
    setIsFavorite(newState);
    setToast({
      show: true,
      message: newState ? 'Added to favorites' : 'Removed from favorites',
      type: newState ? 'add' : 'remove'
    });
  };

  return (
    <div className="bg-bg-light h-full w-full overflow-y-auto relative flex flex-col">
      {/* Background with blur */}
      <div 
        className="absolute inset-0 z-0 opacity-20 grayscale"
        style={{
             backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfMEr_b79PtfJ9TeQ2d5VvoTD-k2c74BtmhSP47gAolYI7VfzLCyH73Fhj2bwTnn0GtlrL43bj0RQAIdx0czkG8WS7ZcuKb9f-Tgx7DIJ-CY7Du6F1zz5VMVDjxaX9sC1HEJFcwOGR41tgXojLMvUKmcR4R-Eu8BrwRkRveqrcbEZAHxzADb_09F5MQX-WdgXT1iZzV2YBow6gSFeUmG3_OzlLkHv6dbwCtIB0NzwFBxSxvFaL8B30xc5tJWwLTzZ9H9l8t8LwLCNN")',
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             backgroundAttachment: 'fixed'
        }}
      ></div>

      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-primary active:scale-90 transition-transform hover:bg-white/50"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div>
            <h1 className="text-lg font-black tracking-tight text-gray-900">Diamond Hill Station</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest">In Service</span>
            </div>
          </div>
        </div>
        <button 
            onClick={handleToggleFavorite}
            className="w-10 h-10 rounded-full flex items-center justify-center active:scale-90 transition-transform hover:bg-white/50"
        >
          <span className={`material-symbols-outlined text-[28px] transition-colors duration-300 ${isFavorite ? 'material-symbols-filled text-hk-yellow' : 'text-gray-400'}`}>
            star
          </span>
        </button>
      </header>

      <main className="flex-1 relative z-10 px-4 pt-6 pb-32">
        {/* Street View Card */}
        <section className="relative w-full h-56 rounded-[2rem] overflow-hidden mb-6 shadow-xl border-4 border-white">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDoBr6es3aBNBfPpZuUDvQyHGdagnmb1frgg1mZ44b_Ku_lXpGXWnC1KKvA6Q1SzDbsdwEUgM4DkEhuCKO73C9qmHC_yJ_sB_erqhb_cT_2QCykUXdimuFnyJNyCdhm8o2rZat9sNQpBPHJdlSVJrfqOQe7YHQcJbAlkuyYQvtPJHYywSlF8FsAdFe1WtXlQIjGsX2aBezMJv-GW1n7EdGr8zLKcRUVQyNwT8ZYaOeEPYJbjheD4atRG0bUcN1W4NtGjJXha-_tvZaK")'
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <div className="bg-white/80 backdrop-blur-md flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-red-200 shadow-lg">
               <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                 <span className="material-symbols-outlined text-red-600 text-[16px] material-symbols-filled">group</span>
               </div>
               <div className="flex flex-col">
                 <p className="text-[10px] font-black text-red-700 leading-none">Crowded</p>
                 <p className="text-[9px] text-red-600/80 font-bold leading-none mt-0.5">~90 people</p>
               </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
            <span className="material-symbols-outlined text-[16px] text-primary">streetview</span>
            <span className="text-[11px] font-bold text-primary">Street View</span>
          </div>
        </section>

        {/* CTA */}
        <div className="mb-8">
          <button 
            onClick={() => navigate('/onboard')}
            className="w-full bg-primary text-white font-black py-4 rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined">directions</span>
            <span>I'm on board (Start Navigation)</span>
          </button>
        </div>

        {/* Available Lines */}
        <div className="space-y-4 mb-8">
          <h3 className="text-xs font-black text-primary/60 uppercase tracking-widest pl-1">Available Lines</h3>
          
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl flex items-center justify-between border-l-8 border-l-primary shadow-sm">
            <div className="flex items-center gap-4">
               <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-inner">11M</div>
               <div>
                 <p className="text-xs font-bold text-gray-500">To Wong Tai Sin</p>
                 <p className="text-lg font-black text-primary">Arriving in 2 min</p>
               </div>
            </div>
            <div className="bg-green-100 px-3 py-1 rounded-full text-[10px] font-black text-green-700 uppercase">Fast</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl flex items-center justify-between border-l-8 border-l-primary shadow-sm">
            <div className="flex items-center gap-4">
               <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-inner">19M</div>
               <div>
                 <p className="text-xs font-bold text-gray-500">To Tsz Wan Shan</p>
                 <p className="text-lg font-black text-hk-yellow">Arriving in 8 min</p>
               </div>
            </div>
            <div className="bg-yellow-100 px-3 py-1 rounded-full text-[10px] font-black text-yellow-700 uppercase">Slow</div>
          </div>
        </div>

        {/* Crowd Verification */}
        <div className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm">
           <div className="flex items-center gap-2 mb-3">
             <span className="material-symbols-outlined text-primary text-[20px]">my_location</span>
             <p className="text-sm font-black text-primary">GPS Verification Active</p>
           </div>
           <h4 className="text-lg font-bold text-gray-900 mb-1">Is this station really crowded right now?</h4>
           <p className="text-xs text-gray-500 mb-5 font-medium">Help other commuters by verifying the real-time queue status.</p>
           
           <div className="flex gap-3">
             <button className="flex-1 py-3 px-4 rounded-2xl border-2 border-primary text-primary font-bold flex items-center justify-center gap-2 bg-green-50 active:bg-primary active:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                Confirm
             </button>
             <button className="flex-1 py-3 px-4 rounded-2xl border-2 border-hk-red text-hk-red font-bold flex items-center justify-center gap-2 bg-red-50 active:bg-hk-red active:text-white transition-colors">
                <span className="material-symbols-outlined text-[20px]">cancel</span>
                Deny
             </button>
           </div>
        </div>
      </main>

      {/* TOAST NOTIFICATION BUBBLE */}
      <div 
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900/90 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl z-[60] flex items-center gap-3 transition-all duration-300 ${toast.show ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95 pointer-events-none'}`}
      >
        <span className={`material-symbols-outlined text-[20px] material-symbols-filled ${toast.type === 'add' ? 'text-hk-yellow' : 'text-gray-400'}`}>
            {toast.type === 'add' ? 'check_circle' : 'remove_circle'}
        </span>
        <span className="text-sm font-bold tracking-wide">{toast.message}</span>
      </div>
    </div>
  );
};

export default StationDetailScreen;