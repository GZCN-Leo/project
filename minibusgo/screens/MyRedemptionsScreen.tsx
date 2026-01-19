import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyRedemptionsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Reset to false first to allow re-triggering animation if clicked quickly
    setShowToast(false);
    setTimeout(() => setShowToast(true), 10);
    
    // Hide after animation finishes (1.5s matches css animation duration)
    setTimeout(() => setShowToast(false), 1500);
  };

  const openCoffeeVoucher = () => {
      navigate('/redeem-voucher', {
          state: {
              title: 'Hot Beverage Voucher',
              subtitle: 'Present at counter to scan',
              code: 'MBG - XP92 - 880',
              expiry: 'DEC 31, 2024',
              transactionId: '#99281726',
              icon: 'local_cafe',
              iconBg: 'bg-[#FFF3E0]',
              iconColor: 'text-[#E65100]'
          }
      });
  };

  const openMtrVoucher = () => {
      navigate('/redeem-voucher', {
          state: {
              title: 'MTR Single Ride Ticket',
              subtitle: 'Scan at the turnstile',
              code: 'HKTR - 5521 - QR7',
              expiry: 'OCT 15, 2024',
              transactionId: '#88102934',
              icon: 'confirmation_number',
              iconBg: 'bg-blue-50',
              iconColor: 'text-blue-500'
          }
      });
  };

  return (
    <div className="h-full w-full bg-[#f8f9fa] flex flex-col overflow-hidden font-sans">
      <style>{`
        @keyframes toast-rise {
          0% { top: 75%; opacity: 0; transform: translate(-50%, 0) scale(0.5); }
          15% { top: 70%; opacity: 1; transform: translate(-50%, 0) scale(1.15); }
          30% { transform: translate(-50%, 0) scale(1); }
          70% { top: 58%; opacity: 1; transform: translate(-50%, 0) scale(1); }
          100% { top: 50%; opacity: 0; transform: translate(-50%, -20px) scale(0.9); }
        }
        .animate-toast-rise {
          position: fixed;
          left: 50%;
          z-index: 100;
          animation: toast-rise 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>

      {/* Toast Notification */}
      {showToast && (
        <div className="animate-toast-rise pointer-events-none">
           <div className="bg-gray-800/90 backdrop-blur-md text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 border border-white/10">
               <span className="material-symbols-outlined text-green-400 text-[20px] material-symbols-filled">check_circle</span>
               <span className="text-sm font-bold tracking-wide">Copied to clipboard</span>
           </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-6 bg-[#f8f9fa] sticky top-0 z-10">
         <button 
           onClick={() => navigate('/profile')} 
           className="text-primary flex items-center justify-center size-10 -ml-3 active:opacity-60 transition-opacity"
         >
            <span className="material-symbols-outlined font-bold text-2xl">arrow_back_ios_new</span>
         </button>
         <h1 className="text-xl font-bold text-gray-900 flex-1 text-center pr-7">My Redemptions</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-10 space-y-8">
        {/* Available Section */}
        <div>
            <h2 className="text-xs font-bold text-green-600 uppercase tracking-widest mb-4 pl-1">Available to Use</h2>
            <div className="space-y-4">
                {/* Card 1: Coffee */}
                <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
                    {/* Top Part */}
                    <div className="flex items-start justify-between mb-5">
                        <div className="flex items-center gap-4">
                            <div className="size-14 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-orange-500 text-[26px]">local_cafe</span>
                            </div>
                            <div>
                                <h3 className="text-[17px] font-bold text-gray-900 leading-tight mb-0.5">Hot Beverage<br/>Voucher</h3>
                                <p className="text-[13px] text-gray-500 font-medium">Any Tall-sized drink</p>
                            </div>
                        </div>
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide">Unused</span>
                    </div>
                    {/* Code Part */}
                    <div className="bg-[#f8f9fa] rounded-2xl p-4 flex items-center justify-between mb-4">
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">Redemption Code</p>
                            <p className="text-[15px] font-bold text-gray-900 tracking-wider font-mono">MBG - XP92 - 880</p>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                onClick={handleCopy}
                                className="size-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors active:scale-95"
                            >
                                <span className="material-symbols-outlined text-gray-700 text-[20px] font-medium">content_copy</span>
                            </button>
                             <button 
                                onClick={openCoffeeVoucher}
                                className="size-10 bg-primary border border-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-green-800 transition-colors active:scale-95"
                             >
                                <span className="material-symbols-outlined text-white text-[20px]">qr_code_2</span>
                            </button>
                        </div>
                    </div>
                    <p className="text-center text-[11px] font-medium text-gray-400">Valid until Dec 31, 2024</p>
                </div>

                {/* Card 2: MTR */}
                <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
                     <div className="flex items-start justify-between mb-5">
                        <div className="flex items-center gap-4">
                            <div className="size-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-blue-500 text-[26px]">confirmation_number</span>
                            </div>
                            <div>
                                <h3 className="text-[17px] font-bold text-gray-900 leading-tight mb-0.5">MTR Single Ride<br/>Ticket</h3>
                                <p className="text-[13px] text-gray-500 font-medium">Adult Fare (Any Station)</p>
                            </div>
                        </div>
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide">Unused</span>
                    </div>
                     <div className="bg-[#f8f9fa] rounded-2xl p-4 flex items-center justify-between mb-4">
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">Redemption Code</p>
                            <p className="text-[15px] font-bold text-gray-900 tracking-wider font-mono">HKTR - 5521 - QR7</p>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                onClick={handleCopy}
                                className="size-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors active:scale-95"
                            >
                                <span className="material-symbols-outlined text-gray-700 text-[20px] font-medium">content_copy</span>
                            </button>
                             <button 
                                onClick={openMtrVoucher}
                                className="size-10 bg-primary border border-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-green-800 transition-colors active:scale-95"
                             >
                                <span className="material-symbols-outlined text-white text-[20px]">qr_code_2</span>
                            </button>
                        </div>
                    </div>
                    <p className="text-center text-[11px] font-medium text-gray-400">Valid until Oct 15, 2024</p>
                </div>
            </div>
        </div>

        {/* Past Section */}
        <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 pl-1">Past Redemptions</h2>
            <div className="space-y-4">
                 {/* Card 3: Breakfast */}
                 <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
                    <div className="flex items-start justify-between mb-5">
                        <div className="flex items-center gap-4">
                            <div className="size-14 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-gray-500 text-[26px]">lunch_dining</span>
                            </div>
                            <div>
                                <h3 className="text-[16px] font-bold text-gray-900 leading-tight mb-0.5">Breakfast Combo</h3>
                                <p className="text-[13px] text-gray-500 font-medium">Redeemed at Causeway Bay</p>
                            </div>
                        </div>
                        <span className="bg-gray-200 text-gray-500 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide">Used</span>
                    </div>
                    <div className="bg-[#f8f9fa] rounded-2xl p-4 flex items-center justify-between">
                         <p className="text-[15px] font-bold text-gray-400 tracking-widest">•••• •••• - 829</p>
                         <p className="text-[11px] font-medium text-gray-400 italic">Used on Aug 20, 2023</p>
                    </div>
                </div>

                {/* Card 4: Coupon */}
                 <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100">
                    <div className="flex items-start justify-between mb-5">
                        <div className="flex items-center gap-4">
                            <div className="size-14 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-red-400 text-[26px]">shopping_bag</span>
                            </div>
                            <div>
                                <h3 className="text-[16px] font-bold text-gray-400 leading-tight mb-0.5">HK$20 Mall Coupon</h3>
                                <p className="text-[13px] text-gray-300 font-medium">Expired Reward</p>
                            </div>
                        </div>
                        <span className="bg-red-100 text-red-500 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide">Expired</span>
                    </div>
                    <div className="bg-red-50 rounded-2xl p-4 flex items-center justify-between">
                         <p className="text-[14px] font-bold text-red-300 tracking-wide">EXPD - 9901 - VAL</p>
                         <p className="text-[10px] font-bold text-red-400">Expired Jul 01, 2023</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MyRedemptionsScreen;