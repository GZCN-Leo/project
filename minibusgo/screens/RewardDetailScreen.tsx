import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RewardDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleRedeem = () => {
    setShowSuccess(true);
    
    // 1. Show success message
    // 2. After 1.5s, trigger the closing animation
    // 3. After animation finishes (300ms), navigate back
    setTimeout(() => {
      setIsClosing(true);
      setTimeout(() => {
        navigate(-1);
      }, 300);
    }, 1500);
  };

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      {/* Header - Absolute Top */}
      <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-4 pointer-events-none">
         {/* Pointer events auto for buttons to ensure they are clickable over the image */}
         <button 
            onClick={() => navigate(-1)} 
            className="pointer-events-auto size-10 bg-white/80 backdrop-blur-md flex items-center justify-center rounded-full hover:bg-white shadow-sm transition-colors"
         >
            <span className="material-symbols-outlined text-gray-900">arrow_back_ios_new</span>
         </button>
         
         {/* Points Badge */}
         <div className="bg-white/90 backdrop-blur-md text-primary px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm font-bold border border-gray-100">
             <span className="material-symbols-outlined text-sm material-symbols-filled text-primary">monetization_on</span>
             <span className="text-xs">1,250</span>
          </div>
      </header>

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto pb-32">
         {/* Hero Image Area */}
         <div className="relative w-full h-[45vh]">
            <img 
               src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" 
               className="w-full h-full object-cover"
               alt="Artisan Coffee" 
            />
            {/* Gradient Overlay for visual depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/5"></div>
            
            {/* Floating Tags on Image */}
            <div className="absolute bottom-10 left-6 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
               <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
               <span className="text-xs font-bold text-gray-900">Hot or Cold Drink</span>
            </div>
         </div>

         {/* Content Container - Overlaps Image slightly for sheet effect */}
         <div className="relative -mt-6 bg-white rounded-t-[32px] px-6 pt-8 pb-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            {/* Decorative Drag Handle */}
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>

            <h1 className="text-2xl font-black text-gray-900 mb-2 leading-tight">Artisan Coffee Voucher</h1>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
               Enjoy a premium coffee at any participating branch across Hong Kong. Valid for any handcrafted beverage size Grande or smaller.
            </p>

            <div className="space-y-8">
               {/* Provider & Locations */}
               <div>
                  <div className="flex items-center gap-2 mb-3">
                     <div className="bg-green-50 p-1.5 rounded-lg">
                        <span className="material-symbols-outlined text-primary text-[20px] material-symbols-filled">storefront</span>
                     </div>
                     <h3 className="font-bold text-gray-900">Provider & Locations</h3>
                  </div>
                  <div className="border border-gray-100 rounded-2xl p-4 bg-gray-50/50">
                     <h4 className="font-bold text-gray-900 mb-1">Premium Roasters HK</h4>
                     <p className="text-xs text-gray-500 mb-3 leading-relaxed">Available at over 50 locations across HK Island, Kowloon, and New Territories.</p>
                     <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                        View nearby participating stores
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                     </button>
                  </div>
               </div>

               {/* Validity */}
               <div>
                  <div className="flex items-center gap-2 mb-3">
                      <div className="bg-green-50 p-1.5 rounded-lg">
                        <span className="material-symbols-outlined text-primary text-[20px] material-symbols-filled">calendar_today</span>
                      </div>
                     <h3 className="font-bold text-gray-900">Validity</h3>
                  </div>
                  <div className="border border-gray-100 rounded-2xl p-4 bg-gray-50/50 flex items-center justify-between">
                     <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Expires</p>
                        <p className="font-bold text-gray-900 text-sm mt-0.5">Valid until 2026-12-31</p>
                     </div>
                     <div className="h-8 w-px bg-gray-200 mx-4"></div>
                     <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Usage</p>
                        <p className="font-bold text-gray-900 text-sm mt-0.5">All day</p>
                     </div>
                  </div>
               </div>
               
               {/* Terms */}
               <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Terms & Conditions</h3>
                  <ul className="text-xs text-gray-500 space-y-2 ml-1">
                     <li className="flex gap-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 shrink-0"></span>
                        Valid for any handcrafted beverage up to 500ml.
                     </li>
                     <li className="flex gap-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 shrink-0"></span>
                        Non-refundable and cannot be exchanged for cash.
                     </li>
                     <li className="flex gap-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 shrink-0"></span>
                        Cannot be used in conjunction with other offers.
                     </li>
                  </ul>
               </div>
            </div>
         </div>
      </div>

      {/* Footer - Fixed Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-30">
         <button 
            onClick={handleRedeem}
            className="w-full bg-primary hover:bg-green-800 text-white h-14 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-between px-2 active:scale-[0.98] transition-all overflow-hidden group"
         >
            <div className="flex-1 text-center font-black text-lg tracking-wide group-hover:translate-x-2 transition-transform uppercase">Confirm Redemption</div>
            <div className="bg-white/20 px-4 py-2 rounded-xl flex flex-col items-center min-w-[90px] backdrop-blur-sm">
               <span className="material-symbols-outlined text-white text-sm mb-0.5 material-symbols-filled">monetization_on</span>
               <span className="text-xs font-bold leading-none">500 Points</span>
            </div>
         </button>
      </div>

      {/* Success Popup Overlay with Silky Animations */}
      {showSuccess && (
        <div className={`absolute inset-0 z-50 flex items-center justify-center px-10 transition-all duration-300 ease-in-out ${isClosing ? 'bg-black/0 backdrop-blur-none' : 'bg-black/40 backdrop-blur-sm'}`}>
           <div className={`bg-white w-full max-w-xs rounded-[32px] p-8 flex flex-col items-center shadow-2xl transform transition-all duration-300 cubic-bezier(0.4, 0, 0.2, 1) ${isClosing ? 'scale-50 opacity-0 translate-y-8 blur-sm' : 'scale-100 opacity-100 translate-y-0'}`}>
              <div className="size-20 bg-primary text-white rounded-full flex items-center justify-center mb-4 shadow-lg shadow-primary/30">
                 <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">Success!</h2>
              <p className="text-sm text-gray-500 text-center mb-6">Your voucher is ready.</p>
              
              <div className="flex items-center gap-3 bg-red-50 text-red-600 px-5 py-3 rounded-2xl w-full justify-center">
                 <span className="material-symbols-outlined text-2xl material-symbols-filled">remove</span>
                 <span className="text-xl font-black">500</span>
                 <span className="text-xs font-bold uppercase tracking-wide mt-1 opacity-80">Points</span>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default RewardDetailScreen;