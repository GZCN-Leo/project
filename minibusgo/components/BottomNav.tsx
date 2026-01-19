import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check login state (Default is guest/false if item doesn't exist)
  const isLoggedIn = !!localStorage.getItem('minibus_user');
  
  // Determine active state, grouping /routes, /favorites and /route-detail under the Routes tab
  const isActive = (path: string) => {
    if (path === '/routes') {
      return location.pathname === '/routes' || location.pathname === '/favorites' || location.pathname === '/route-detail';
    }
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[60] h-[84px] bg-white border-t border-gray-100 flex items-end justify-around pb-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => navigate('/')}
        className={`flex flex-col items-center gap-1 w-16 mb-1 ${isActive('/') ? 'text-primary' : 'text-gray-400'}`}
      >
        <span className={`material-symbols-outlined text-[26px] ${isActive('/') ? 'material-symbols-filled' : ''}`}>map</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">Map</span>
      </button>

      <div className="relative -top-6 flex flex-col items-center w-20">
        <button 
          onClick={() => navigate(isLoggedIn ? '/profile' : '/login')}
          className={`size-16 rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.1)] border-4 border-white active:scale-95 transition-transform ${
              isLoggedIn 
              ? `bg-primary text-white shadow-[0_8px_20px_rgba(0,100,0,0.3)] ${isActive('/profile') ? 'ring-2 ring-primary/20' : ''}`
              : `bg-white text-gray-700 hover:bg-gray-50`
          }`}
        >
          <span className={`material-symbols-outlined text-[32px] ${isLoggedIn ? 'material-symbols-filled' : ''}`}>
             {isLoggedIn ? 'person' : 'login'}
          </span>
        </button>
        <div className="text-center mt-1.5">
          <span className={`text-[10px] font-bold uppercase tracking-wide ${isActive('/profile') ? 'text-primary' : 'text-gray-900'}`}>
             {isLoggedIn ? 'Account' : 'Log In'}
          </span>
        </div>
      </div>

      <button 
        onClick={() => navigate('/routes')}
        className={`flex flex-col items-center gap-1 w-16 mb-1 ${isActive('/routes') ? 'text-primary' : 'text-gray-400'}`}
      >
        <span className={`material-symbols-outlined text-[26px] ${isActive('/routes') ? 'material-symbols-filled' : ''}`}>alt_route</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">Routes</span>
      </button>
    </nav>
  );
};