import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Mock data for search results
const MOCK_LOCATIONS = [
  { id: '1', name: 'Quarry Bay Station', desc: 'MTR Station • Island Line', type: 'subway', icon: 'directions_subway' },
  { id: '2', name: 'Quarry Bay Park', desc: 'Park • Tai Koo', type: 'park', icon: 'park' },
  { id: '3', name: 'Cityplaza', desc: 'Shopping Mall • Tai Koo', type: 'mall', icon: 'local_mall' },
  { id: '4', name: 'Taikoo Place', desc: 'Office Complex • Quarry Bay', type: 'building', icon: 'business' },
  { id: '5', name: 'North Point', desc: 'District • Hong Kong Island', type: 'location', icon: 'location_on' },
  { id: '6', name: 'Kowloon Bay', desc: 'District • Kowloon', type: 'location', icon: 'location_on' },
  { id: '7', name: 'APM Mall', desc: 'Shopping Mall • Kwun Tong', type: 'mall', icon: 'local_mall' },
];

// Define Zoom Levels: 0=Overview (No Stations), 1=Normal, 2=Detailed
const ZOOM_LEVELS = [1.0, 1.5, 2.5];

export default function MapScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isExpanded, setIsExpanded] = useState(false);
  const [destination, setDestination] = useState<string | null>(null);
  const [zoomIndex, setZoomIndex] = useState(1); // Default to Normal (Index 1 -> 1.5x)
  const [showTopInfo, setShowTopInfo] = useState(true); // Control visibility of Location/Routes (Default View)
  const [isComparisonCollapsed, setIsComparisonCollapsed] = useState(true); // Control visibility of Comparison Details - Default to Collapsed
  const [isBoarded, setIsBoarded] = useState(false); // Track if user is on a trip
  
  // Login State for Map Display
  const isLoggedIn = !!localStorage.getItem('minibus_user');

  // Plan Details State (for dynamic comparison cards)
  const [planDetails, setPlanDetails] = useState<any>(null);

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard State
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [keyboardMode, setKeyboardMode] = useState<'ABC' | '123'>('ABC');

  // Comparison Mode State
  const [routeToggle, setRouteToggle] = useState(true); // true = active

  const currentScale = ZOOM_LEVELS[zoomIndex];
  // Show stations only if zoom level is Normal (Index 1) or Detailed (Index 2), AND drawer is not expanded
  const showStations = zoomIndex >= 1; // Always show on map for this design

  // Calculate dynamic bottom position for action buttons
  const getActionButtonsBottom = () => {
    if (destination) {
       if (isExpanded) return '86%';
       // If Comparison is Collapsed, button should be lower
       return isComparisonCollapsed ? '290px' : '550px';
    }
    if (isExpanded) {
       return '10%'; // Hidden/Low priority behind drawer when fully expanded searching
    }
    // Drawer Bottom (84px) + Drawer Height (340px or 250px) + Padding (20px)
    // 84 + 340 + 20 = 444px
    // 84 + 250 + 20 = 354px
    return showTopInfo ? '444px' : '354px';
  };

  // Check boarded status on mount and when returning to screen
  useEffect(() => {
    const checkBoardedStatus = () => {
        const status = localStorage.getItem('minibus_boarded') === 'true';
        setIsBoarded(status);
    };
    
    checkBoardedStatus();
    
    // Also listen for focus events if we come back from another tab/window, although SPA routing usually handles this via mount
    window.addEventListener('focus', checkBoardedStatus);
    return () => window.removeEventListener('focus', checkBoardedStatus);
  }, [location]); // Re-check on navigation

  // Handle incoming navigation state (e.g. from SavedPlansScreen)
  useEffect(() => {
    if (location.state?.plan) {
      const plan = location.state.plan;
      setPlanDetails(plan);
      setDestination(plan.destination);
      setIsComparisonCollapsed(true); // Default to collapsed when loading a plan
      // Optional: Auto expand to make it obvious
      // setIsExpanded(true); 
    }
  }, [location]);

  // Physical Keyboard Listener
  useEffect(() => {
    if (!showKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid handling if meta keys are pressed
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

  const toggleDrawer = () => {
    setIsExpanded(!isExpanded);
    if (isExpanded) {
      // If closing, blur input and hide keyboard
      inputRef.current?.blur();
      setIsSearching(false);
      setShowKeyboard(false);
    }
  };

  const handleZoomIn = () => {
    setZoomIndex(prev => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
  };

  const handleZoomOut = () => {
    setZoomIndex(prev => Math.max(prev - 1, 0));
  };

  const handleInputFocus = () => {
    setIsExpanded(true);
    setIsSearching(true);
    setShowKeyboard(true);
    // If we have a destination selected, clear it to start fresh search
    if (destination) {
      setDestination(null);
      setPlanDetails(null);
      setSearchQuery('');
    }
  };

  const handleBackFromSearch = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSearching(false);
    setSearchQuery('');
    setShowKeyboard(false);
    setIsExpanded(false);
    inputRef.current?.blur();
  };

  const handleSelectLocation = (locationName: string) => {
    setDestination(locationName);
    setIsSearching(false);
    setSearchQuery(locationName); 
    setShowKeyboard(false);
    inputRef.current?.blur();
    setIsComparisonCollapsed(true); // Default to collapsed on new selection
    
    // Create default plan details for manual search
    setPlanDetails({
        destination: locationName,
        title: locationName,
        routeTitle: `Current → ${locationName}`,
        cards: [
            {
                id: 'def1',
                type: 'minibus',
                title: 'MINIBUS 11',
                isRecommended: false,
                status: 'delay',
                statusText: 'Expected Delay',
                mainStat: '12 mins (Full)',
                subStat: 'Est. arrival: 12 mins',
                navText: '150M TO STOP',
                color: 'hk-red',
                bg: 'bg-[#FFF5F5]',
                border: 'border-[#FFE0E0]'
            },
            {
                id: 'def2',
                type: 'mtr',
                title: 'MTR',
                isRecommended: true,
                status: 'available',
                statusText: '', // No status text shown in original design for MTR
                mainStat: '24 mins',
                subStat: 'Direct route',
                navText: '200M TO STATION',
                color: 'primary',
                bg: 'bg-white',
                border: 'border-primary'
            }
        ]
    });
  };

  const clearRoute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDestination(null);
    setPlanDetails(null);
    setSearchQuery('');
    setIsExpanded(false);
    setIsSearching(false);
    setShowKeyboard(false);
  };

  // Keyboard Logic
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

  // Filter results
  const filteredLocations = MOCK_LOCATIONS.filter(loc => 
    loc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative w-full h-full bg-gray-200 overflow-hidden">
      {/* Background Map Simulation */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1u4yv7mN6V33785C9vEVpMWGSKdXaq4pqzC02_wG6IOg2ewhq44qXiXdPS9V7oEEc0nUgun4M9k-PSxNiwDJ4Zf51gseUyTYPPGdoP0XZj_BD1Sq9mUEQUxkN16GJ5zSKdDXqIvtn3v6EddenutgAoj1IiA2Ac74gIaVTcFfI9S4DtpnizQOmnpwJ_g0LlGobwq755mVeMX0jck2_DWzQiqnhfR_Aqh0HLtOrPeob6w-n5NF3BY147F240SYwxXsx-DWsLwwCe6w8")',
          transform: `scale(${currentScale})`,
          opacity: 0.9
        }}
      ></div>

      {/* SVG Path Overlay Simulation - Only show when route is active */}
      {destination && (
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none z-10 transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ transform: `scale(${currentScale})` }}
        >
          <svg className="w-full h-full" viewBox="0 0 400 800">
            {/* Minibus Route (Red) */}
            <path d="M 50 250 L 150 280 L 250 450 L 320 600" fill="none" opacity="0.6" stroke="#FF3B30" strokeDasharray="8 4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6"></path>
            {/* MTR Route (Green) */}
            <path d="M 50 250 L 80 400 L 180 550 L 320 600" fill="none" stroke="#006400" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8"></path>
          </svg>
        </div>
      )}

      {/* --- MAP ELEMENTS --- */}

      {/* ACCOUNT INDICATOR (POINTS OR LOGIN) */}
      <div className="absolute top-4 left-4 z-40 animate-fade-in-down">
         <button 
            onClick={() => navigate(isLoggedIn ? '/profile' : '/login')} 
            className="bg-white/90 backdrop-blur-md rounded-full pl-2 pr-3 py-1.5 flex items-center gap-2 shadow-lg border border-gray-100 active:scale-95 transition-transform"
         >
            <div className={`size-6 rounded-full flex items-center justify-center text-white ${isLoggedIn ? 'bg-hk-yellow' : 'bg-primary'}`}>
               <span className={`material-symbols-outlined text-[16px] ${isLoggedIn ? 'material-symbols-filled' : ''}`}>
                  {isLoggedIn ? 'monetization_on' : 'account_circle'}
               </span>
            </div>
            <div className="text-left">
               <p className="text-[10px] font-bold text-gray-400 uppercase leading-none">{isLoggedIn ? 'Balance' : 'Account'}</p>
               <p className="text-[13px] font-black text-gray-900 leading-none">{isLoggedIn ? '1,250' : 'Login'}</p>
            </div>
         </button>
      </div>

      {/* Green Banner Message */}
      <div 
         className={`absolute top-[18%] left-1/2 -translate-x-1/2 z-30 transition-all duration-500 w-max max-w-[90%]
         ${destination ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
      >
        <div className="bg-primary text-white text-[11px] font-bold px-4 py-3 rounded-full shadow-xl flex items-center gap-2 relative">
          <span>Near Diamond Hill Stn: Report crowd to earn points!</span>
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-3 h-3 bg-primary rotate-45"></div>
        </div>
      </div>

      {/* Action Buttons Right Side */}
      <div 
        className="absolute right-4 flex flex-col items-end gap-3 z-[60] transition-all duration-500 ease-[0.25,1,0.5,1]"
        style={{ bottom: getActionButtonsBottom() }}
      >
        <button 
            onClick={() => navigate('/report', { state: { tab: isBoarded ? 'onboard' : 'station' } })}
            className={`size-12 text-white rounded-full shadow-2xl flex items-center justify-center border-2 border-white active:scale-90 transition-transform mb-2 ${isBoarded ? 'bg-hk-blue' : 'bg-primary'}`}
        >
            <span className="material-symbols-outlined text-xl font-variation-settings-fill">
                {isBoarded ? 'directions_bus' : 'campaign'}
            </span>
        </button>
        
        {/* Zoom Buttons Container */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex flex-col border border-white/20">
            <button 
                onClick={handleZoomIn}
                disabled={zoomIndex >= ZOOM_LEVELS.length - 1}
                className="size-10 flex items-center justify-center text-gray-700 active:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-lg">add</span>
            </button>
            <div className="h-px w-full bg-gray-200/50"></div>
            <button 
                onClick={handleZoomOut}
                disabled={zoomIndex <= 0}
                className="size-10 flex items-center justify-center text-gray-700 active:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-lg">remove</span>
            </button>
        </div>
      </div>


      {/* Station Marker: Diamond Hill (Updated Design) */}
      <div 
        className={`absolute top-[28%] left-[8%] z-30 transition-all duration-500 ease-in-out origin-center ${showStations ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}
      >
          <button 
            onClick={() => navigate('/station/diamond-hill')}
            className="bg-white rounded-[18px] px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.15)] active:scale-95 transition-transform border border-gray-100 relative"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[14px] font-black text-gray-900 leading-tight">Diamond Hill PTI</span>
              <div className="h-5 w-px bg-gray-300"></div>
              <div className="flex items-center gap-1 text-gray-500">
                 <span className="material-symbols-outlined text-[14px]">directions_bus</span>
                 <span className="text-[10px] font-bold uppercase tracking-wider">TERMINAL</span>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5">
               <span className="bg-[#006400] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">19M</span>
               <span className="bg-[#007AFF] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">11M</span>
               <span className="bg-[#006400] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">70</span>
            </div>
            {/* Down Arrow */}
             <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100"></div>
          </button>
      </div>

      {/* --- BOTTOM DRAWER --- */}
      <div 
        className={`fixed left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.12)] transition-all duration-500 ease-[0.25,1,0.5,1] rounded-t-[32px] overflow-hidden flex flex-col ${
            isExpanded ? 'z-[70]' : 'z-50'
        } ${
            destination 
            ? (isExpanded ? 'bottom-0 h-[85%]' : (isComparisonCollapsed ? 'bottom-0 h-[280px]' : 'bottom-0 h-[520px]')) 
            : (isExpanded 
                ? 'bottom-0 h-[92%]' 
                : (showTopInfo ? 'bottom-[84px] h-[340px]' : 'bottom-[84px] h-[250px]') // Reduced height when collapsed
              ) 
        }`}
      >
        {/* Handle */}
        <div 
          className="w-full pt-3 pb-2 flex justify-center cursor-pointer touch-none bg-white z-10"
          onClick={toggleDrawer}
        >
           <div className="w-10 h-1 bg-gray-200 rounded-full"></div>
        </div>
        
        <div className="flex-1 overflow-y-auto hide-scrollbar bg-white">
          
          {/* CONTENT: COMPARISON MODE */}
          {destination && planDetails ? (
             <div className="px-5 pb-24 animate-fade-in flex flex-col h-full">
                 {/* COLLAPSE/EXPAND TOGGLE BUTTON FOR COMPARISON MODE */}
                 <div className="flex justify-center -mt-1 mb-2">
                    <button 
                        onClick={() => setIsComparisonCollapsed(!isComparisonCollapsed)}
                        className="w-12 h-6 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors active:scale-90"
                    >
                        <span className="material-symbols-outlined text-[20px]">
                            {isComparisonCollapsed ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                        </span>
                    </button>
                 </div>

                 {isComparisonCollapsed ? (
                    // --- COLLAPSED VIEW ---
                    <div className="animate-fade-in">
                       <div className="flex gap-3 mb-4">
                           {planDetails.cards.map((card: any) => (
                             <button
                                key={card.id}
                                onClick={() => navigate('/route-comparison')}
                                className={`flex-1 rounded-2xl p-3 border active:scale-95 transition-transform flex flex-col gap-1 text-left ${
                                    card.type === 'minibus' ? 'bg-[#FFF5F5] border-red-100' : 'bg-[#F0FDF4] border-green-100'
                                }`}
                             >
                                <div className="flex items-center gap-2">
                                    <span className={`material-symbols-outlined text-[16px] ${
                                        card.type === 'minibus' ? 'text-hk-red' : 'text-primary'
                                    }`}>
                                        {card.type === 'minibus' ? 'directions_bus' : 'train'}
                                    </span>
                                    <span className={`text-[10px] font-black uppercase ${
                                        card.type === 'minibus' ? 'text-hk-red' : 'text-primary'
                                    }`}>
                                        {card.title}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-[14px] font-black text-gray-900 leading-tight">
                                        {card.mainStat.replace('Full / 0 seats', '12 mins (Full)').replace('24 min', '24 mins')}
                                    </p>
                                    {card.isRecommended && (
                                         <p className="text-[10px] font-bold text-green-600">(Recommended)</p>
                                    )}
                                </div>
                             </button>
                           ))}
                       </div>
                       
                       {/* Search Bar & Boarded Button (Shared) */}
                       <div className="flex items-center gap-2 mb-2">
                            <div className="bg-gray-100 rounded-2xl px-4 py-3 flex items-center gap-3 flex-1">
                                <span className="material-symbols-outlined text-gray-400">search</span>
                                <input 
                                type="text" 
                                placeholder="Search other routes..." 
                                className="bg-transparent border-none outline-none text-sm font-medium w-full placeholder-gray-400"
                                readOnly 
                                onClick={handleInputFocus}
                                />
                            </div>
                            <button 
                                onClick={(e) => { e.stopPropagation(); navigate('/boarding-status'); }}
                                className="bg-white border border-gray-200 shadow-sm rounded-2xl px-3 py-3 flex items-center gap-1.5 shrink-0 active:bg-gray-50 transition-colors"
                            >
                                <span className="material-symbols-outlined text-green-700 text-[18px]">directions_bus</span>
                                <span className="text-[11px] font-bold text-green-700">Boarded?</span>
                            </button>
                        </div>
                        <div className="mt-auto pt-1 text-center pb-2">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">SWIPE UP FOR DETAILS</p>
                        </div>
                    </div>
                 ) : (
                    // --- EXPANDED VIEW ---
                    <div className="animate-fade-in flex flex-col h-full">
                        {/* Row 1: Route Toggle */}
                        <div className="bg-[#f5f8f5] border border-gray-100 rounded-2xl p-2 pl-4 pr-2 flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                {/* Toggle Switch -> Acts as Close Button for Demo */}
                                <button 
                                onClick={clearRoute}
                                className={`w-11 h-6 rounded-full p-1 transition-colors relative ${routeToggle ? 'bg-primary' : 'bg-gray-300'}`}
                                >
                                <div className={`size-4 bg-white rounded-full shadow-sm transition-transform ${routeToggle ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                </button>
                                <span className="text-[15px] font-bold text-gray-900">{planDetails.routeTitle}</span>
                            </div>
                            <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-sm active:bg-gray-50">
                            <span className="material-symbols-outlined text-[16px] material-symbols-filled text-primary">bookmark</span>
                            <span className="text-[11px] font-bold text-gray-700">SAVE</span>
                            </button>
                        </div>

                        {/* Row 2: Status Indicator */}
                        <div className="flex items-center gap-2 mb-4 pl-1">
                            <span className="material-symbols-outlined text-primary text-[20px]">radar</span>
                            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">LIVE MONITORING ACTIVE</span>
                        </div>

                        {/* Row 3: Destination Info */}
                        <div className="flex items-end justify-between mb-6 pl-1">
                            <div>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                <div className="size-5 rounded-full bg-gray-100 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-[14px] text-gray-500 material-symbols-filled">location_on</span>
                                </div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">TO DESTINATION</p>
                                </div>
                                <h2 className="text-[22px] font-black text-gray-900 leading-none">{planDetails.title || destination}</h2>
                            </div>
                            {/* Switch Button to Navigate to Saved Plans */}
                            <button 
                                onClick={() => navigate('/saved-plans')} 
                                className="bg-[#E8F5E9] text-primary p-2.5 rounded-2xl active:bg-green-200 transition-colors flex flex-col items-center justify-center min-w-[50px]"
                            >
                            <span className="material-symbols-outlined text-[24px]">swap_vert</span>
                            <span className="text-[9px] font-bold uppercase mt-0.5">Switch</span>
                            </button>
                        </div>

                        {/* Row 4: Comparison Cards */}
                        <div className="flex gap-3 overflow-x-visible mb-6">
                            {planDetails.cards.map((card: any) => (
                                <div 
                                key={card.id}
                                onClick={() => navigate('/route-comparison')}
                                className={`flex-1 min-w-[45%] ${card.bg} border-2 ${card.border} rounded-[24px] p-4 relative flex flex-col justify-between cursor-pointer active:scale-95 transition-transform ${card.isRecommended ? 'shadow-[0_4px_20px_rgba(0,100,0,0.1)]' : ''}`}
                                >
                                    {card.isRecommended && (
                                        <div className="absolute -top-3 left-4 bg-primary text-white text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                                            RECOMMENDED
                                        </div>
                                    )}

                                    <div>
                                        <div className="flex justify-between items-start mb-2 mt-1">
                                            <p className={`text-[10px] font-black uppercase tracking-wider text-${card.color}`}>{card.title}</p>
                                        </div>
                                        
                                        {card.statusText && (
                                            <div className="flex items-center gap-1.5 mb-3">
                                                <span className={`material-symbols-outlined text-${card.color} text-[16px] material-symbols-filled`}>
                                                    {card.status === 'delay' ? 'error' : (card.status === 'due' ? 'schedule' : 'check_circle')}
                                                </span>
                                                <span className={`text-[11px] font-bold text-${card.color}`}>{card.statusText}</span>
                                            </div>
                                        )}
                                        {!card.statusText && <div className="mb-3 h-[18px]"></div>}

                                        <div className="mb-4">
                                            <p className="text-[18px] font-black text-gray-900 leading-tight">{card.mainStat}</p>
                                            <p className="text-[12px] font-medium text-gray-500 mt-0.5">{card.subStat}</p>
                                        </div>
                                    </div>

                                    <button className={`w-full rounded-xl py-2 flex items-center justify-center gap-1 shadow-sm mt-auto ${card.type === 'minibus' ? (card.status === 'delay' ? 'bg-[#FFE5E5] text-hk-red' : 'bg-[#E8F5E9] text-primary') : 'bg-[#E8F5E9] text-primary'} ${card.type === 'minibus' ? 'text-gray-600' : 'font-bold'}`}>
                                        <span className="material-symbols-outlined text-[14px] rotate-45">navigation</span>
                                        <span className="text-[9px] font-bold uppercase">{card.navText}</span>
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Row 5: Search Bar & Boarded Button */}
                        <div className="flex items-center gap-2 mb-2">
                            <div className="bg-gray-100 rounded-2xl px-4 py-3 flex items-center gap-3 flex-1">
                                <span className="material-symbols-outlined text-gray-400">search</span>
                                <input 
                                type="text" 
                                placeholder="Search other routes..." 
                                className="bg-transparent border-none outline-none text-sm font-medium w-full placeholder-gray-400"
                                readOnly 
                                onClick={handleInputFocus}
                                />
                            </div>
                            <button 
                                onClick={(e) => { e.stopPropagation(); navigate('/boarding-status'); }}
                                className="bg-white border border-gray-200 shadow-sm rounded-2xl px-3 py-3 flex items-center gap-1.5 shrink-0 active:bg-gray-50 transition-colors"
                            >
                                <span className="material-symbols-outlined text-green-700 text-[18px]">directions_bus</span>
                                <span className="text-[11px] font-bold text-green-700">Boarded?</span>
                            </button>
                        </div>

                        <div className="mt-auto pt-2 text-center pb-2">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">SWIPE UP FOR DETAILS</p>
                        </div>
                    </div>
                 )}
             </div>
          ) : (
            /* DEFAULT SEARCH / HOME CONTENT */
             <div className="px-5 pb-32 pt-2">
                
                {/* 1. CURRENT LOCATION HEADER (Shown when not searching AND showTopInfo is true) */}
                {!isSearching && showTopInfo && (
                    <div className="flex items-center justify-between mb-6 animate-fade-in">
                        <div className="flex items-center gap-3">
                            <div className="size-12 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-primary text-xl material-symbols-filled">location_on</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Current Location</p>
                                <h2 className="text-[18px] font-black text-gray-900 leading-none">Diamond Hill Stn Exit A1</h2>
                            </div>
                        </div>
                        <button className="size-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors shrink-0">
                            <span className="material-symbols-outlined material-symbols-filled text-[20px]">notifications</span>
                        </button>
                    </div>
                )}

                {/* 2. NEARBY ROUTES CHIPS (Shown when not searching AND showTopInfo is true) */}
                {!isSearching && showTopInfo && (
                    <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-6 -mx-5 px-5 pb-2 animate-fade-in">
                        {/* Chip 1 */}
                        <button className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl p-2 pr-4 min-w-[140px] shrink-0 active:scale-95 transition-transform">
                            <div className="bg-primary text-white font-bold text-sm px-2 py-1.5 rounded-lg min-w-[36px]">11</div>
                            <div className="text-left">
                                <p className="text-[11px] font-bold text-gray-900 leading-tight">~15 people</p>
                                <p className="text-[10px] font-bold text-green-600">3 mins</p>
                            </div>
                        </button>
                         {/* Chip 2 */}
                        <button className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl p-2 pr-4 min-w-[140px] shrink-0 active:scale-95 transition-transform">
                            <div className="bg-primary text-white font-bold text-sm px-2 py-1.5 rounded-lg min-w-[36px]">11S</div>
                            <div className="text-left">
                                <p className="text-[11px] font-bold text-gray-900 leading-tight">~8 people</p>
                                <p className="text-[10px] font-bold text-green-600">7 mins</p>
                            </div>
                        </button>
                         {/* Chip 3 */}
                        <button className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl p-2 pr-4 min-w-[140px] shrink-0 active:scale-95 transition-transform">
                            <div className="bg-[#007AFF] text-white font-bold text-sm px-2 py-1.5 rounded-lg min-w-[36px]">11M</div>
                            <div className="text-left">
                                <p className="text-[11px] font-bold text-gray-900 leading-tight">~20 people</p>
                                <p className="text-[10px] font-bold text-green-600">1 min</p>
                            </div>
                        </button>
                    </div>
                )}

                <div className="flex items-center gap-2 mb-4 relative">
                    <div className="relative flex-1">
                      <div className={`absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4`}>
                         <span className="material-symbols-outlined text-gray-400 text-[22px]">search</span>
                      </div>
                      {isSearching && (
                          <button 
                            onClick={handleBackFromSearch}
                            className="absolute inset-y-0 left-0 pl-3 flex items-center z-10 text-gray-600"
                          >
                            <span className="material-symbols-outlined">arrow_back</span>
                          </button>
                      )}
                      <input 
                        ref={inputRef}
                        value={searchQuery}
                        readOnly
                        onClick={handleInputFocus}
                        className={`block w-full py-4 bg-gray-100/50 border-none rounded-2xl text-[15px] font-bold text-gray-900 placeholder-gray-400 cursor-text focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all duration-300 ${isSearching ? 'pl-11' : 'pl-12'}`}
                        placeholder="Where are you going?" 
                        type="text"
                      />
                    </div>
                    
                    {!isSearching && (
                        <button 
                            onClick={(e) => { e.stopPropagation(); navigate('/boarding-status'); }}
                            className="bg-white border border-gray-200 shadow-sm rounded-2xl size-[56px] flex flex-col items-center justify-center gap-0.5 shrink-0 active:bg-gray-50 transition-colors"
                        >
                            <span className="material-symbols-outlined text-green-700 text-[24px]">directions_bus</span>
                            {/* <span className="text-[10px] font-bold text-green-700">Boarded?</span> */}
                        </button>
                    )}
                </div>

                {/* QUICK ACCESS GRID */}
                {!isSearching && (
                    <div className="grid grid-cols-4 gap-2 mb-2 px-1">
                        <button 
                            onClick={() => handleSelectLocation('Home')}
                            className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                        >
                            <div className="size-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
                                <span className="material-symbols-outlined text-[24px] material-symbols-filled">home</span>
                            </div>
                            <span className="text-[11px] font-bold text-gray-500">Home</span>
                        </button>
                        
                        <button 
                            onClick={() => handleSelectLocation('Office')}
                            className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                        >
                            <div className="size-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 shadow-sm border border-orange-100">
                                <span className="material-symbols-outlined text-[24px] material-symbols-filled">work</span>
                            </div>
                            <span className="text-[11px] font-bold text-gray-500">Work</span>
                        </button>

                         <button 
                            onClick={() => navigate('/favorites')}
                            className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                        >
                            <div className="size-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-100">
                                <span className="material-symbols-outlined text-[24px] material-symbols-filled">star</span>
                            </div>
                            <span className="text-[11px] font-bold text-gray-500">Favorites</span>
                        </button>

                         <button 
                            onClick={() => navigate('/recent-history')}
                            className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                        >
                            <div className="size-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-100">
                                <span className="material-symbols-outlined text-[24px]">history</span>
                            </div>
                            <span className="text-[11px] font-bold text-gray-500">Recent</span>
                        </button>
                    </div>
                )}

                {/* Collapse/Expand Button */}
                {!isSearching && (
                    <div className="flex justify-center pb-2">
                        <button 
                            onClick={() => setShowTopInfo(!showTopInfo)}
                            className="w-12 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors active:scale-90"
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                {showTopInfo ? 'keyboard_arrow_down' : 'keyboard_arrow_up'}
                            </span>
                        </button>
                    </div>
                )}

                {isSearching && searchQuery && (
                   <div className="space-y-1">
                        {filteredLocations.map((item) => (
                          <button 
                            key={item.id}
                            onClick={() => handleSelectLocation(item.name)}
                            className="w-full flex items-center gap-4 p-3 hover:bg-gray-50/50 rounded-xl transition-colors active:scale-[0.99]"
                          >
                             <div className="bg-gray-100 p-3 rounded-full shrink-0">
                                <span className="material-symbols-outlined text-gray-600 text-[20px]">{item.icon}</span>
                             </div>
                             <div className="text-left border-b border-gray-50/50 flex-1 pb-3">
                                <p className="text-[15px] font-bold text-gray-900">{item.name}</p>
                                <p className="text-[13px] text-gray-500 mt-0.5">{item.desc}</p>
                             </div>
                          </button>
                        ))}
                   </div>
                )}
                
                {/* Fallback to original Quick Tabs if searching but empty query? 
                    Actually, if searching, we just show empty or search history if we implemented it fully.
                    For this demo, we can just hide the original tabs if not needed or show them if keyboard is hidden.
                    But per new design, the default view is replaced by Location+Routes.
                */}
             </div>
          )}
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
           <button onClick={() => setShowKeyboard(false)} className="text-blue-500 font-bold text-[17px]">Done</button>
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
}