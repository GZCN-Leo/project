import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock data for search suggestions matching the screenshot
const SEARCH_SUGGESTIONS = [
  { id: '1', name: 'Choi Hung Stn', address: 'Kowloon, Hong Kong', distance: '2.5km', type: 'station' },
  { id: '2', name: 'Choi Hung Estate', address: 'Prince Edward Road East', distance: '2.8km', type: 'location' },
];

const RECENT_HISTORY = [
  { id: '3', name: 'Diamond Hill Station', address: 'MTR • Tuen Ma Line', distance: '1.2km', type: 'station' },
  { id: '4', name: 'APM Millennium City 5', address: 'Kwun Tong Road', distance: '3.5km', type: 'mall' },
];

const SearchScreen: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('Choi Hun'); // Pre-fill to match screenshot example, usually empty
  
  // Keyboard State
  const [showKeyboard, setShowKeyboard] = useState(true); 
  const [keyboardMode, setKeyboardMode] = useState<'ABC' | '123'>('ABC');

  // Physical Keyboard Listener
  useEffect(() => {
    if (!showKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Backspace') {
        setQuery(prev => prev.slice(0, -1));
      } else if (e.key === ' ') {
        setQuery(prev => prev + ' ');
      } else if (e.key.length === 1) {
        setQuery(prev => prev + e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showKeyboard]);

  // Keyboard Logic
  const handleKeyClick = (key: string) => {
    if (key === 'backspace') {
      setQuery(prev => prev.slice(0, -1));
    } else if (key === 'space') {
       setQuery(prev => prev + ' ');
    } else if (key === 'mode_switch') {
       setKeyboardMode(prev => prev === 'ABC' ? '123' : 'ABC');
    } else {
      setQuery(prev => prev + key);
    }
  };

  // Determine which list to show based on query
  // In a real app, this would filter. Here we toggle mock lists for demo.
  const displayList = query.length > 0 ? SEARCH_SUGGESTIONS : RECENT_HISTORY;
  const listTitle = query.length > 0 ? 'SEARCH SUGGESTIONS' : 'RECENT HISTORY';

  return (
    <div className="bg-white h-full w-full flex flex-col relative">
      {/* Top Search Bar */}
      <div className="pt-6 px-4 pb-0 bg-white sticky top-0 z-[10000]">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-3 relative">
            <span className="material-symbols-outlined text-gray-400 text-[20px]">search</span>
            <input 
              readOnly
              onClick={() => setShowKeyboard(true)}
              className="flex-1 bg-transparent border-none p-0 text-[16px] font-medium text-gray-900 placeholder-gray-400 focus:ring-0"
              value={query}
              placeholder="Search destination"
            />
            {query && (
              <button 
                onClick={() => setQuery('')} 
                className="bg-gray-300 rounded-full p-0.5 flex items-center justify-center hover:bg-gray-400 transition-colors"
              >
                <span className="material-symbols-outlined text-white text-[14px]">close</span>
              </button>
            )}
          </div>
          <button onClick={() => navigate(-1)} className="text-green-700 font-bold text-[16px] px-1">Cancel</button>
        </div>
        
        {/* Quick filters / Tabs */}
        <div className="flex gap-3 pt-4 pb-2">
          <button 
            onClick={() => navigate('/favorites')}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-50 py-3 rounded-full border border-gray-100 active:bg-gray-100 transition-colors"
          >
            <div className="bg-green-700 rounded-full p-0.5 flex items-center justify-center">
                 <span className="material-symbols-outlined text-white text-[12px] material-symbols-filled">star</span>
            </div>
            <span className="text-[13px] font-bold text-gray-700">Favorites</span>
          </button>
          <button 
            onClick={() => navigate('/recent-history')}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-50 py-3 rounded-full border border-gray-100 active:bg-gray-100 transition-colors"
          >
            <span className="material-symbols-outlined text-gray-400 text-[18px]">history</span>
            <span className="text-[13px] font-bold text-gray-700">Recent History</span>
          </button>
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto pb-8 transition-all duration-300 ${showKeyboard ? 'pb-[280px]' : ''}`}>
        {/* List Section */}
        <div className="py-4">
           <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-5">{listTitle}</h3>
           <div className="divide-y divide-gray-50">
             {displayList.map((item, idx) => {
               // Logic to determine icon style based on index/type for demo visual matching
               const isFirst = idx === 0 && query.length > 0;
               const iconBg = isFirst ? 'bg-green-50' : 'bg-gray-50';
               const iconColor = isFirst ? 'text-green-700' : 'text-gray-400';
               
               return (
                <button 
                  key={item.id} 
                  onClick={() => navigate('/station/diamond-hill')}
                  className="w-full flex items-center justify-between py-3 px-5 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className={`size-10 ${iconBg} rounded-full flex items-center justify-center shrink-0`}>
                      <span className={`material-symbols-outlined ${iconColor} text-[20px] material-symbols-filled`}>location_on</span>
                    </div>
                    <div className="text-left min-w-0">
                      <p className="text-[15px] font-bold text-gray-900 leading-tight truncate">{item.name}</p>
                      <p className="text-[13px] text-gray-400 mt-0.5 truncate">{item.address}</p>
                    </div>
                  </div>
                  <span className="text-[12px] font-medium text-gray-400 shrink-0">{item.distance}</span>
                </button>
               );
             })}
           </div>
        </div>

        {/* Recent Destinations Grid */}
        <div className="px-5 pt-4 pb-6">
          <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6">RECENT DESTINATIONS</h3>
          <div className="flex justify-between px-2">
            {[
              { icon: 'home', label: 'Home', color: 'text-white', bg: 'bg-blue-100' }, // Visual tweak: icon usually colored on light bg, but let's match design pattern
              { icon: 'work', label: 'Work', color: 'text-white', bg: 'bg-orange-100' },
              { icon: 'favorite', label: 'Gym', color: 'text-white', bg: 'bg-gray-100' },
              { icon: 'add', label: 'Add', color: 'text-white', bg: 'bg-gray-100' },
            ].map((item, idx) => {
                // Adjusting colors to match the "soft" look of the screenshot
                let circleClass = '';
                let iconClass = '';
                if (item.label === 'Home') {
                    circleClass = 'bg-blue-50';
                    iconClass = 'text-blue-500 material-symbols-filled';
                } else if (item.label === 'Work') {
                    circleClass = 'bg-orange-50';
                    iconClass = 'text-orange-500 material-symbols-filled';
                } else if (item.label === 'Gym') {
                    circleClass = 'bg-gray-100';
                    iconClass = 'text-gray-500 material-symbols-filled';
                } else {
                    circleClass = 'bg-gray-100';
                    iconClass = 'text-gray-600';
                }

                return (
                  <button key={idx} className="flex flex-col items-center gap-2 active:scale-95 transition-transform">
                    <div className={`size-14 ${circleClass} rounded-full flex items-center justify-center`}>
                      <span className={`material-symbols-outlined text-[24px] ${iconClass}`}>{item.icon}</span>
                    </div>
                    <span className="text-[12px] font-medium text-gray-600">{item.label}</span>
                  </button>
                );
            })}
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

export default SearchScreen;