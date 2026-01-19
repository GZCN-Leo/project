import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RecentHistoryScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [keyboardMode, setKeyboardMode] = useState<'ABC' | '123'>('ABC');

  const destinations = [
    { name: 'Choi Hung MTR Station', address: 'Kowloon East', time: '10 mins ago', icon: 'location_on' },
    { name: 'Diamond Hill PTI', address: 'Kowloon City', time: '1 hour ago', icon: 'location_on' },
    { name: 'Kwun Tong APM', address: 'Kwun Tong', time: 'Yesterday', icon: 'location_on' },
  ];

  const routes = [
    { code: '11M', from: 'Hang Hau', to: 'Diamond Hill', status: 'Estimated arrival: 4 mins' },
    { code: '1A', from: 'Sai Kung', to: 'Choi Hung', status: 'Standard route' },
    { code: '101M', from: 'Hang Hau', to: 'Sai Kung', status: 'Frequent route' },
  ];

  // Physical Keyboard Listener
  useEffect(() => {
    if (!showKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Backspace') {
        setSearchQuery(prev => prev.slice(0, -1));
      } else if (e.key === ' ') {
        setSearchQuery(prev => prev + ' ');
      } else if (e.key.length === 1) {
        setSearchQuery(prev => prev + e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showKeyboard]);

  const handleKeyClick = (key: string) => {
    if (key === 'backspace') {
      setSearchQuery(prev => prev.slice(0, -1));
    } else if (key === 'space') {
       setSearchQuery(prev => prev + ' ');
    } else if (key === 'mode_switch') {
       setKeyboardMode(prev => prev === 'ABC' ? '123' : 'ABC');
    } else {
      setSearchQuery(prev => prev + key);
    }
  };

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      {/* Header */}
      <div className="px-4 py-4 flex items-center sticky top-0 bg-white z-20">
        <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="text-gray-900 p-1 -ml-1">
                <span className="material-symbols-outlined text-[26px] font-medium">arrow_back</span>
            </button>
            <h1 className="text-[20px] font-bold text-gray-900">Search</h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 pb-2 sticky top-[68px] bg-white z-20">
        <div className="flex items-center gap-2">
            <div className="bg-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 flex-1">
                <span className="material-symbols-outlined text-gray-500 text-[22px] font-medium">search</span>
                <input 
                    type="text" 
                    placeholder="Search destination"
                    className="bg-transparent border-none outline-none text-[16px] text-gray-900 placeholder-gray-500 w-full font-normal"
                    value={searchQuery}
                    readOnly
                    onClick={() => setShowKeyboard(true)}
                />
                {searchQuery && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSearchQuery(''); }} 
                    className="bg-gray-300 rounded-full p-0.5 flex items-center justify-center hover:bg-gray-400 transition-colors"
                  >
                    <span className="material-symbols-outlined text-white text-[14px]">close</span>
                  </button>
                )}
            </div>
            <button 
                onClick={() => navigate('/boarding-status')}
                className="bg-white border border-gray-200 shadow-sm rounded-xl px-3 py-3 flex items-center gap-1.5 shrink-0 active:bg-gray-50 transition-colors"
            >
                <span className="material-symbols-outlined text-green-700 text-[20px]">directions_bus</span>
                <span className="text-[11px] font-bold text-green-700">Boarded?</span>
            </button>
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto pt-4 transition-all duration-300 ${showKeyboard ? 'pb-[280px]' : 'pb-10'}`}>
        {/* Recent Destinations */}
        <div className="mb-6">
            <h2 className="px-4 text-[16px] font-bold text-gray-900 mb-3">Recent Destinations</h2>
            <div className="divide-y divide-gray-50">
                {destinations.map((item, idx) => (
                    <div 
                        key={idx} 
                        onClick={() => navigate('/station/diamond-hill')}
                        className="px-4 py-3.5 flex items-center gap-4 active:bg-gray-50 transition-colors cursor-pointer"
                    >
                        <div className="size-11 rounded-xl bg-[#e8f5e9] flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-primary text-[22px] material-symbols-filled">{item.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="text-[15px] font-bold text-gray-900 truncate leading-tight mb-0.5">{item.name}</h3>
                            <p className="text-[13px] text-gray-500 truncate">{item.address}</p>
                        </div>
                        <span className="text-[11px] text-gray-400 whitespace-nowrap">{item.time}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Recent Routes */}
        <div>
            <h2 className="px-4 text-[16px] font-bold text-gray-900 mb-3">Recent Routes</h2>
            <div className="divide-y divide-gray-50">
                {routes.map((item, idx) => (
                    <div 
                        key={idx} 
                        onClick={() => navigate('/route-detail')}
                        className="px-4 py-3.5 flex items-center gap-4 active:bg-gray-50 transition-colors cursor-pointer"
                    >
                        <div className="size-11 rounded-xl bg-[#e8f5e9] flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-primary text-[22px]">directions_bus</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 truncate mb-0.5">
                                <span className="text-[15px] font-bold text-primary">{item.code}:</span>
                                <span className="text-[15px] font-bold text-gray-900 truncate">
                                    {item.from} <span className="text-gray-400 font-normal mx-0.5">→</span> {item.to}
                                </span>
                            </div>
                            <p className="text-[13px] text-gray-500 truncate">{item.status}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* --- BACKDROP FOR KEYBOARD CLOSE --- */}
      {showKeyboard && (
        <div className="fixed inset-0 z-[9998] bg-transparent" onClick={() => setShowKeyboard(false)} />
      )}

      {/* --- CUSTOM KEYBOARD --- */}
       <div 
        className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[9999] bg-[#d1d5db] pb-safe transition-transform duration-300 cubic-bezier(0.4, 0, 0.2, 1) ${showKeyboard ? 'translate-y-0' : 'translate-y-full'}`}
       >
        {/* Toolbar */}
        <div className="bg-[#f3f4f6] flex justify-between items-center px-4 py-2 border-b border-gray-300 shadow-sm">
           <button onClick={() => setShowKeyboard(false)} className="p-1">
             <span className="material-symbols-outlined text-gray-500 text-3xl">keyboard_hide</span>
           </button>
           <button onClick={() => {
                // Mock search action
                navigate('/station/diamond-hill');
                setShowKeyboard(false);
           }} className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-[15px] px-4 py-1.5 rounded-lg transition-colors">Search</button>
        </div>

        {/* Keys Grid */}
        <div className="p-2 pb-6 max-w-[500px] mx-auto">
           {keyboardMode === '123' ? (
             <div className="grid grid-cols-3 gap-1.5">
               {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                 <button 
                   key={num}
                   onClick={() => handleKeyClick(num.toString())}
                   className="bg-white rounded-lg h-12 shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#e5e7eb] flex items-center justify-center"
                 >
                   <span className="text-2xl font-normal text-gray-900">{num}</span>
                 </button>
               ))}
               <button onClick={() => handleKeyClick('mode_switch')} className="bg-gray-200 rounded-lg h-12 flex items-center justify-center font-bold text-gray-700 text-sm shadow-[0_1px_0_rgba(0,0,0,0.3)]">ABC</button>
               <button onClick={() => handleKeyClick('0')} className="bg-white rounded-lg h-12 shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#e5e7eb] flex items-center justify-center text-2xl">0</button>
               <button onClick={() => handleKeyClick('backspace')} className="bg-gray-200 rounded-lg h-12 flex items-center justify-center active:bg-white/50 shadow-[0_1px_0_rgba(0,0,0,0.3)]">
                  <span className="material-symbols-outlined text-gray-900 text-xl">backspace</span>
               </button>
             </div>
           ) : (
             <div className="flex flex-col gap-2">
                {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, i) => (
                   <div key={i} className="flex justify-center gap-1.5">
                      {row.split('').map(char => (
                         <button 
                           key={char} 
                           onClick={() => handleKeyClick(char)}
                           className="flex-1 bg-white rounded-md h-11 shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#e5e7eb] flex items-center justify-center min-w-[30px]"
                         >
                            <span className="text-lg font-medium text-gray-900">{char}</span>
                         </button>
                      ))}
                   </div>
                ))}
                <div className="flex gap-1.5 mt-1">
                   <button onClick={() => handleKeyClick('mode_switch')} className="flex-[1.5] bg-gray-200 rounded-md h-11 flex items-center justify-center font-bold text-gray-700 text-xs shadow-[0_1px_0_rgba(0,0,0,0.3)]">123</button>
                   <button onClick={() => handleKeyClick('space')} className="flex-[4] bg-white rounded-md h-11 shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#e5e7eb] flex items-center justify-center text-sm text-gray-500">space</button>
                   <button onClick={() => handleKeyClick('backspace')} className="flex-[1.5] bg-gray-200 rounded-md h-11 flex items-center justify-center active:bg-white/50 shadow-[0_1px_0_rgba(0,0,0,0.3)]">
                      <span className="material-symbols-outlined text-gray-900 text-xl">backspace</span>
                   </button>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default RecentHistoryScreen;