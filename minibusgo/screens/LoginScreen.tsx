import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  // Physical Keyboard Listener
  useEffect(() => {
    if (!showKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid handling if meta keys are pressed
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Backspace') {
        setPhoneNumber(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(e.key))) {
        if (phoneNumber.length < 8) {
             setPhoneNumber(prev => prev + e.key);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showKeyboard, phoneNumber]);

  const handleKeyClick = (key: string) => {
    if (key === 'backspace') {
      setPhoneNumber(prev => prev.slice(0, -1));
    } else {
      if (phoneNumber.length < 8) { // Simple limit for HK numbers
        setPhoneNumber(prev => prev + key);
      }
    }
  };

  const handleLogin = () => {
    // Mock Login
    localStorage.setItem('minibus_user', 'true');
    navigate('/');
  };

  const handleGuest = () => {
    // Clear Login
    localStorage.removeItem('minibus_user');
    navigate('/');
  };

  return (
    <div className="h-full w-full bg-white flex flex-col relative overflow-hidden">
      <div className={`flex-1 flex flex-col items-center pt-10 px-6 overflow-y-auto transition-all duration-300 ${showKeyboard ? 'pb-[300px]' : ''}`}>
        {/* Logo Area */}
        <div className="size-24 bg-primary rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
           <span className="material-symbols-outlined text-white text-5xl">directions_bus</span>
        </div>
        
        <h1 className="text-3xl font-black text-primary mb-2">MinibusGo</h1>
        <p className="text-gray-500 font-medium mb-12">Hong Kong Commuter Assistant</p>

        {/* Inputs */}
        <div className="w-full space-y-5 mb-8">
           <div>
              <label className={`block text-xs font-bold uppercase tracking-widest mb-2 transition-colors ${showKeyboard ? 'text-primary' : 'text-primary'}`}>Mobile Number</label>
              <div className="flex gap-3">
                 <div className="w-24 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center relative">
                    <span className="font-bold text-gray-900">+852</span>
                    <span className="material-symbols-outlined text-gray-400 text-sm ml-1">expand_more</span>
                 </div>
                 <input 
                   type="text" 
                   value={phoneNumber}
                   readOnly
                   onClick={() => setShowKeyboard(true)}
                   placeholder="6000 0000"
                   className={`flex-1 bg-white border rounded-xl px-4 py-3.5 font-bold text-gray-900 placeholder-gray-300 outline-none transition-all ${showKeyboard ? 'border-primary ring-4 ring-primary/10' : 'border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20'}`}
                 />
              </div>
           </div>

           <div>
              <label className="block text-xs font-bold text-primary uppercase tracking-widest mb-2">SMS Verification Code</label>
              <div className="relative">
                 <input 
                   type="text" 
                   placeholder="6-digit code"
                   onClick={() => setShowKeyboard(false)} // Close number keyboard if clicking here
                   className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 font-bold text-gray-900 placeholder-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                 />
                 <button className="absolute right-2 top-2 bottom-2 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold px-3 rounded-lg transition-colors">
                    Send Code
                 </button>
              </div>
           </div>
        </div>

        <button 
          onClick={handleLogin}
          className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all"
        >
           Login / Sign Up
        </button>

        <div className="w-full flex items-center gap-4 my-8">
           <div className="h-px bg-gray-100 flex-1"></div>
           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Or continue with</span>
           <div className="h-px bg-gray-100 flex-1"></div>
        </div>

        <div className="w-full space-y-3 pb-6">
           <button className="w-full bg-white border border-gray-200 text-gray-800 font-bold py-3.5 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/1200px-WhatsApp.svg.png" className="w-5 h-5" alt="WhatsApp" />
              Login with WhatsApp
           </button>
           <button className="w-full bg-white border border-gray-200 text-gray-800 font-bold py-3.5 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              {/* Official Apple Logo SVG */}
              <svg className="w-5 h-5" viewBox="0 0 384 512" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
              </svg>
              Sign in with Apple
           </button>
        </div>

        {/* Guest Option */}
        <button 
            onClick={handleGuest}
            className="mb-8 text-gray-400 font-bold text-sm hover:text-gray-600 transition-colors py-2"
        >
            Continue without login
        </button>

      </div>

      {/* --- BACKDROP FOR KEYBOARD CLOSE --- */}
      {showKeyboard && (
        <div className="fixed inset-0 z-[9998] bg-transparent" onClick={() => setShowKeyboard(false)} />
      )}

      {/* Custom Numeric Keyboard Component */}
      <div 
        className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[9999] bg-[#d1d5db] pb-safe transition-transform duration-300 cubic-bezier(0.4, 0, 0.2, 1) ${showKeyboard ? 'translate-y-0' : 'translate-y-full'}`}
      >
        {/* Keyboard Toolbar */}
        <div className="bg-[#f3f4f6] flex justify-between items-center px-4 py-2 border-b border-gray-300 shadow-sm">
           <button onClick={() => setShowKeyboard(false)} className="p-1">
             <span className="material-symbols-outlined text-gray-500 text-3xl">keyboard_hide</span>
           </button>
           <button onClick={() => setShowKeyboard(false)} className="text-blue-500 font-bold text-[17px]">Done</button>
        </div>

        {/* Keys Grid */}
        <div className="grid grid-cols-3 gap-[6px] p-[6px] pb-6 max-w-[500px] mx-auto">
           {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
             <button 
               key={num}
               onClick={() => handleKeyClick(num.toString())}
               className="bg-white rounded-[5px] h-12 shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#e5e7eb] flex items-center justify-center"
             >
               <span className="text-[25px] font-normal text-gray-900 leading-none">{num}</span>
             </button>
           ))}
           
           {/* Bottom Row */}
           <div className="bg-transparent"></div> {/* Spacer */}
           <button 
             onClick={() => handleKeyClick('0')}
             className="bg-white rounded-[5px] h-12 shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#e5e7eb] flex items-center justify-center"
           >
             <span className="text-[25px] font-normal text-gray-900 leading-none">0</span>
           </button>
           <button 
             onClick={() => handleKeyClick('backspace')}
             className="bg-transparent rounded-[5px] h-12 flex items-center justify-center active:bg-white/50"
           >
             <span className="material-symbols-outlined text-gray-900 text-[22px]">backspace</span>
           </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;