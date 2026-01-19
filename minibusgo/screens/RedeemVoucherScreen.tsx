import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface VoucherState {
  title: string;
  subtitle: string;
  code: string;
  expiry: string;
  transactionId: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

const RedeemVoucherScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showToast, setShowToast] = useState(false);

  // Default fallback data (Hot Beverage)
  const defaultState: VoucherState = {
    title: 'Hot Beverage Voucher',
    subtitle: 'Present at counter to scan',
    code: 'MBG - XP92 - 880',
    expiry: 'DEC 31, 2024',
    transactionId: '#99281726',
    icon: 'local_cafe',
    iconBg: 'bg-[#FFF3E0]', // Orange-ish light
    iconColor: 'text-[#E65100]' // Orange dark
  };

  // Use passed state or fallback
  const voucherData: VoucherState = location.state || defaultState;

  const handleCopy = () => {
    // Reset to false first to allow re-triggering animation if clicked quickly
    setShowToast(false);
    setTimeout(() => setShowToast(true), 10);
    
    // Hide after animation finishes (1.5s matches css animation duration)
    setTimeout(() => setShowToast(false), 1500);
  };

  return (
    <div className="h-full w-full bg-[#f4f7f4] flex flex-col font-sans overflow-hidden">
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
      <div className="flex items-center justify-between px-6 py-5 relative z-10">
        <button onClick={() => navigate('/my-redemptions')} className="p-1 -ml-2 text-primary active:opacity-60 transition-opacity">
          <span className="material-symbols-outlined text-[26px] font-bold">arrow_back_ios_new</span>
        </button>
        <h1 className="text-[17px] font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">Redeem Voucher</h1>
        <div className="w-8"></div> {/* Spacer for alignment */}
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-8 flex flex-col items-center">
         {/* Main Card */}
         <div className="bg-white w-full rounded-[36px] px-6 py-8 flex flex-col items-center shadow-sm mb-8 mt-2">
            
            {/* Icon */}
            <div className={`size-[72px] ${voucherData.iconBg} rounded-[24px] flex items-center justify-center mb-6`}>
                <span className={`material-symbols-outlined ${voucherData.iconColor} text-[36px]`}>{voucherData.icon}</span>
            </div>

            {/* Title */}
            <h2 className="text-[22px] font-bold text-gray-900 text-center mb-2 leading-tight px-4">{voucherData.title}</h2>
            <p className="text-[15px] text-gray-500 font-medium text-center mb-10">{voucherData.subtitle}</p>

            {/* QR Code */}
            <div className="bg-white p-2 rounded-[24px] mb-10">
                {/* SVG QR Code Simulation - crisp blocks */}
                <svg className="size-[200px]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Top Left Marker */}
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 10H40V40H10V10ZM16 16H34V34H16V16Z" fill="black"/>
                    <rect x="20" y="20" width="10" height="10" fill="black"/>
                    
                    {/* Top Right Marker */}
                    <path fillRule="evenodd" clipRule="evenodd" d="M60 10H90V40H60V10ZM66 16H84V34H66V16Z" fill="black"/>
                    <rect x="70" y="20" width="10" height="10" fill="black"/>

                    {/* Bottom Left Marker */}
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 60H40V90H10V60ZM16 66H34V84H16V66Z" fill="black"/>
                    <rect x="20" y="70" width="10" height="10" fill="black"/>

                    {/* Data Blocks (Randomized simulation) */}
                    <rect x="46" y="10" width="6" height="6" fill="black"/>
                    <rect x="54" y="16" width="6" height="12" fill="black"/>
                    <rect x="46" y="32" width="12" height="6" fill="black"/>
                    
                    <rect x="10" y="46" width="6" height="6" fill="black"/>
                    <rect x="24" y="46" width="12" height="6" fill="black"/>
                    <rect x="42" y="46" width="10" height="10" fill="black"/>
                    <rect x="58" y="46" width="12" height="6" fill="black"/>
                    <rect x="76" y="46" width="14" height="10" fill="black"/>
                    
                    <rect x="46" y="60" width="6" height="14" fill="black"/>
                    <rect x="56" y="60" width="14" height="6" fill="black"/>
                    <rect x="76" y="60" width="6" height="6" fill="black"/>
                    <rect x="86" y="60" width="4" height="6" fill="black"/>

                    <rect x="46" y="78" width="10" height="12" fill="black"/>
                    <rect x="62" y="72" width="6" height="6" fill="black"/>
                    <rect x="70" y="72" width="14" height="6" fill="black"/>
                    
                    <rect x="62" y="82" width="12" height="6" fill="black"/>
                    <rect x="84" y="82" width="6" height="6" fill="black"/>

                    <rect x="10" y="94" width="6" height="2" fill="black"/> {/* decorative */}
                </svg>
            </div>

            {/* Code Section */}
            <div className="w-full bg-[#f8f9fa] rounded-[24px] py-6 px-4 flex flex-col items-center mb-10">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">REDEMPTION CODE</p>
                <p className="text-[19px] font-bold text-gray-900 tracking-[0.1em] font-mono mb-5">{voucherData.code}</p>
                <button 
                    onClick={handleCopy}
                    className="bg-white border border-gray-200 pl-4 pr-5 py-3 rounded-full flex items-center gap-2 shadow-sm hover:bg-gray-50 active:scale-95 transition-all"
                >
                    <span className="material-symbols-outlined text-green-700 text-[20px]">content_copy</span>
                    <span className="text-[13px] font-bold text-green-700">Copy Code</span>
                </button>
            </div>

            {/* Info Footer */}
            <div className="text-center mb-8">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">VALID UNTIL {voucherData.expiry}</p>
                <p className="text-[10px] text-gray-300 font-medium">Transaction ID: {voucherData.transactionId}</p>
            </div>

            {/* Done Button */}
            <button 
                onClick={() => navigate('/my-redemptions')}
                className="w-full bg-[#006400] text-white font-bold text-[16px] py-4 rounded-2xl shadow-lg shadow-green-900/20 active:scale-[0.98] transition-transform"
            >
                Done
            </button>
         </div>

         {/* Bottom Link */}
         <p className="text-[13px] font-medium text-gray-500 mb-6">
             Having trouble scanning? <button className="font-bold text-green-700 underline decoration-green-700/30 decoration-1 underline-offset-2">Ask for help</button>
         </p>
      </div>
    </div>
  );
};

export default RedeemVoucherScreen;