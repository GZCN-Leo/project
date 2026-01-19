import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

// Swipeable Card Component
interface SwipeableCardProps {
  children: React.ReactNode;
  onPin: () => void;
  onDelete: () => void;
  onClickContent: () => void;
  className?: string;
}

const SwipeableCard: React.FC<SwipeableCardProps> = ({ children, onPin, onDelete, onClickContent, className = "" }) => {
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentOffsetX = useRef(0);
  const isClick = useRef(true);

  const ACTION_WIDTH = 160; // Total width of actions

  // Helper to handle drag logic
  const updatePosition = (clientX: number) => {
    const diff = clientX - startX.current;
    if (Math.abs(diff) > 5) isClick.current = false;

    let newOffset = currentOffsetX.current + diff;
    
    // Resistance/Limits
    if (newOffset > 0) newOffset = newOffset * 0.2; // Dragging right (closed)
    if (newOffset < -ACTION_WIDTH) newOffset = -ACTION_WIDTH + (newOffset + ACTION_WIDTH) * 0.2; // Dragging past open

    setOffsetX(newOffset);
  };

  const endDrag = () => {
    setIsDragging(false);
    
    // Snap logic
    if (offsetX < -ACTION_WIDTH / 2) {
      setOffsetX(-ACTION_WIDTH);
      currentOffsetX.current = -ACTION_WIDTH;
    } else {
      setOffsetX(0);
      currentOffsetX.current = 0;
    }
  };

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX;
    isClick.current = true;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    updatePosition(e.touches[0].clientX);
  };

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    isClick.current = true;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    if (e.buttons !== 1) { // Ensure left button is held
        endDrag();
        return;
    }
    e.preventDefault();
    updatePosition(e.clientX);
  };

  return (
    <div className="relative mb-6 select-none group">
      {/* Background Actions Layer */}
      <div className="absolute inset-y-0 right-0 w-[160px] flex rounded-[28px] overflow-hidden">
         <button 
            onClick={onPin}
            className="flex-1 bg-[#007AFF] text-white flex flex-col items-center justify-center gap-1 active:bg-blue-600 transition-colors"
         >
            <span className="material-symbols-outlined text-[24px] material-symbols-filled">push_pin</span>
            <span className="text-[10px] font-bold">PIN</span>
         </button>
         <button 
            onClick={onDelete}
            className="flex-1 bg-[#FF3B30] text-white flex flex-col items-center justify-center gap-1 active:bg-red-600 transition-colors"
         >
            <span className="material-symbols-outlined text-[24px]">delete</span>
            <span className="text-[10px] font-bold">DELETE</span>
         </button>
      </div>

      {/* Foreground Content Layer */}
      <div
        className={`relative z-10 bg-white ${className} cursor-grab active:cursor-grabbing`}
        style={{ 
            transform: `translate3d(${offsetX}px, 0, 0)`,
            transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28)'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={endDrag}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClickCapture={(e) => {
            if (!isClick.current) {
                e.stopPropagation();
                e.preventDefault();
            } else {
                // If it was a click (not a drag), trigger the content click handler
                if (offsetX === 0) onClickContent();
            }
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Data Types
interface PlanCardData {
    id: string;
    title: string;
    titleColor: string; // e.g., 'text-primary'
    bg: string; // e.g., 'bg-primary/5'
    border: string; // e.g., 'border-primary'
    isRecommended: boolean;
    
    // Status badges
    statusTag?: {
        icon: string;
        text: string;
        color: string;
    };
    
    // Main Stats
    mainStat: string;
    subStat: string;
}

interface PlanData {
    id: string;
    type: 'work-home' | 'home-gym' | 'home-office';
    title: string;
    icon: string;
    iconBg: string;
    iconColor: string;
    isActive: boolean; // if true, shows "Active" button, else "Subscribe"
    containerStyle: string; // e.g., borders/shadows
    cards: [PlanCardData, PlanCardData];
}

const SavedPlansScreen: React.FC = () => {
  const navigate = useNavigate();

  // Initial State Data
  const [plans, setPlans] = useState<PlanData[]>([
    {
        id: 'p1',
        type: 'home-office',
        title: 'Home → Office',
        icon: 'work',
        iconBg: 'bg-primary',
        iconColor: 'text-white',
        isActive: true,
        containerStyle: 'border-primary/40 ring-1 ring-primary/5 shadow-[0_16px_32px_-12px_rgba(0,0,0,0.15)]',
        cards: [
            {
                id: 'c1',
                title: 'MTR Island Line',
                titleColor: 'text-primary',
                bg: 'bg-primary/5',
                border: 'border-primary',
                isRecommended: true,
                mainStat: '28 min',
                subStat: 'Direct route'
            },
            {
                id: 'c2',
                title: 'Minibus 28MS',
                titleColor: 'text-hk-red',
                bg: 'bg-red-50/40',
                border: 'border-red-100',
                isRecommended: false,
                statusTag: { icon: 'error', text: 'Expected Delay', color: 'text-hk-red' },
                mainStat: 'Full / 0 seats',
                subStat: 'Est. arrival: 32m'
            }
        ]
    },
    {
        id: 'p2',
        type: 'work-home',
        title: 'Work → Home',
        icon: 'home',
        iconBg: 'bg-gray-100',
        iconColor: 'text-primary',
        isActive: false,
        containerStyle: 'border-gray-200 shadow-sm',
        cards: [
            {
                id: 'c3',
                title: 'Minibus 11M',
                titleColor: 'text-primary',
                bg: 'bg-primary/5',
                border: 'border-primary',
                isRecommended: true,
                statusTag: { icon: 'check_circle', text: 'Available', color: 'text-primary' },
                mainStat: '18 min',
                subStat: '4 seats left'
            },
            {
                id: 'c4',
                title: 'MTR Tung Chung',
                titleColor: 'text-hk-blue',
                bg: 'bg-white',
                border: 'border-gray-100',
                isRecommended: false,
                mainStat: '24 min',
                subStat: '1 transfer'
            }
        ]
    },
    {
        id: 'p3',
        type: 'home-gym',
        title: 'Home → Gym',
        icon: 'fitness_center',
        iconBg: 'bg-gray-100',
        iconColor: 'text-primary',
        isActive: false,
        containerStyle: 'border-gray-200 shadow-sm',
        cards: [
            {
                id: 'c5',
                title: 'Minibus 69',
                titleColor: 'text-primary',
                bg: 'bg-primary/5',
                border: 'border-primary',
                isRecommended: true,
                statusTag: { icon: 'schedule', text: 'Due', color: 'text-primary' },
                mainStat: '12 min',
                subStat: 'Frequent'
            },
            {
                id: 'c6',
                title: 'MTR South Island',
                titleColor: 'text-[#00529b]',
                bg: 'bg-white',
                border: 'border-gray-100',
                isRecommended: false,
                mainStat: '15 min',
                subStat: 'Direct route'
            }
        ]
    }
  ]);

  const handleSubscribe = (planType: string) => {
    // Construct simplified plan data for the map screen
    let planData;
    if (planType === 'work-home') {
        planData = {
            destination: 'Home',
            title: 'Home',
            routeTitle: 'Work → Home',
            cards: [
                {
                    id: 'c1',
                    type: 'minibus',
                    title: 'MINIBUS 11M',
                    isRecommended: true,
                    status: 'available', 
                    statusText: 'Available',
                    mainStat: '18 min',
                    subStat: '4 seats left',
                    navText: '200M TO STOP',
                    color: 'primary',
                    bg: 'bg-white',
                    border: 'border-primary'
                },
                {
                    id: 'c2',
                    type: 'mtr',
                    title: 'MTR TUNG CHUNG',
                    isRecommended: false,
                    status: 'normal',
                    statusText: '',
                    mainStat: '24 min',
                    subStat: '1 transfer',
                    navText: '500M TO STATION',
                    color: 'hk-blue',
                    bg: 'bg-white',
                    border: 'border-gray-200'
                }
            ]
        };
    } else {
         // Default gym fallback
         planData = {
            destination: 'Gym',
            title: 'Gym',
            routeTitle: 'Home → Gym',
            cards: [
                {
                    id: 'c3',
                    type: 'minibus',
                    title: 'MINIBUS 69',
                    isRecommended: true,
                    status: 'due',
                    statusText: 'Due',
                    mainStat: '12 min',
                    subStat: 'Frequent',
                    navText: '50M TO STOP',
                    color: 'primary',
                    bg: 'bg-white',
                    border: 'border-primary'
                },
                {
                    id: 'c4',
                    type: 'mtr',
                    title: 'MTR SOUTH ISLAND',
                    isRecommended: false,
                    status: 'normal',
                    statusText: '',
                    mainStat: '15 min',
                    subStat: 'Direct route',
                    navText: '100M TO STATION',
                    color: 'hk-blue',
                    bg: 'bg-white',
                    border: 'border-gray-200'
                }
            ]
        };
    }
    navigate('/', { state: { plan: planData } });
  };

  const handlePin = (id: string) => {
    setPlans(prev => {
        const index = prev.findIndex(p => p.id === id);
        if (index <= 0) return prev; // Already first or not found
        
        const newPlans = [...prev];
        const [item] = newPlans.splice(index, 1);
        newPlans.unshift(item);
        return newPlans;
    });
  };

  const handleCardClick = () => {
    navigate('/route-comparison');
  };

  return (
    <div className="h-full w-full bg-[#F8F9FA] font-sans overflow-hidden relative flex flex-col">
      {/* Background Image Removed for complete opacity */}

      {/* Header - Made Opaque */}
      <div className="px-6 pt-8 pb-4 flex items-center justify-between bg-[#F8F9FA] sticky top-0 z-50">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Saved Plans</h1>
          <p className="text-[12px] font-semibold text-primary uppercase tracking-wider mt-0.5">Quick Switch</p>
        </div>
        <button 
            onClick={() => navigate(-1)}
            className="size-10 bg-gray-100 rounded-full flex items-center justify-center active:bg-gray-200 transition-colors"
        >
          <span className="material-symbols-outlined text-gray-600 text-[20px]">close</span>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-32 relative z-10">
        
        {plans.map((plan, index) => (
            <SwipeableCard 
                key={`${plan.id}-${index}`} // Composite key ensures remount on reorder, closing the card
                onPin={() => handlePin(plan.id)} 
                onDelete={() => {}}
                onClickContent={handleCardClick}
                className={`rounded-[28px] p-5 border flex flex-col gap-4 ${plan.containerStyle} transition-all duration-300`}
            >
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                        <div className={`size-10 ${plan.iconBg} ${plan.iconColor} rounded-xl flex items-center justify-center shrink-0`}>
                            <span className="material-symbols-outlined text-xl material-symbols-filled">{plan.icon}</span>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-base leading-tight">{plan.title}</h3>
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#00A800] mt-1">
                                <span className="material-symbols-outlined text-[16px]">radar</span>
                                <span>Real-time monitoring active...</span>
                            </div>
                        </div>
                    </div>
                    {plan.isActive ? (
                        <button className="bg-gray-100 text-gray-500 px-4 py-2 rounded-xl text-[12px] font-bold cursor-default">
                           Active
                        </button>
                    ) : (
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleSubscribe(plan.type); }}
                            className="bg-primary text-white px-5 py-2 rounded-xl text-[12px] font-bold shadow-md shadow-primary/20 active:scale-95 transition-transform flex items-center gap-1.5"
                        >
                            <span className="material-symbols-outlined text-sm">push_pin</span>
                            Subscribe
                        </button>
                    )}
                </div>
                
                <div className="flex gap-3">
                    {plan.cards.map((card) => (
                        <div key={card.id} className={`flex-1 rounded-2xl p-3 flex flex-col gap-1 border-2 transition-all min-h-[100px] ${card.border} ${card.bg}`}>
                            <span className={`text-[10px] font-bold uppercase tracking-tight ${card.titleColor}`}>{card.title}</span>
                            
                            {/* Spacer or Tag */}
                            {card.isRecommended ? (
                                <div className="inline-flex mt-1">
                                    <span className="bg-primary text-white text-[9px] px-2 py-0.5 rounded font-bold uppercase">Recommended</span>
                                </div>
                            ) : (
                                card.statusTag ? (
                                    <div className={`flex items-center gap-1.5 py-0.5 ${card.statusTag.color}`}>
                                        <span className="material-symbols-outlined text-sm">{card.statusTag.icon}</span>
                                        <span className="text-[11px] font-bold">{card.statusTag.text}</span>
                                    </div>
                                ) : (
                                    <div className="py-0.5 opacity-0 text-[11px]">spacer</div>
                                )
                            )}
                            
                            {/* If recommended, we might need extra space if there's no status tag in the design */}
                            {card.isRecommended && card.statusTag && (
                                <div className={`flex items-center gap-1.5 ${card.statusTag.color}`}>
                                    <span className="material-symbols-outlined text-sm">{card.statusTag.icon}</span>
                                    <span className="text-[11px] font-bold">{card.statusTag.text}</span>
                                </div>
                            )}

                            <div className="mt-auto">
                                <p className="text-sm font-bold text-gray-900">{card.mainStat}</p>
                                <p className="text-[10px] text-gray-500">{card.subStat}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </SwipeableCard>
        ))}

        {/* Save Current Button */}
        <button className="w-full border-2 border-dashed border-gray-300 rounded-[28px] p-8 flex flex-col items-center justify-center gap-3 group hover:border-primary/50 hover:bg-white transition-all mt-2 active:bg-gray-50">
          <div className="size-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">add</span>
          </div>
          <span className="text-[14px] font-bold text-gray-500 group-hover:text-primary">Save current comparison</span>
        </button>

      </div>
    </div>
  );
};

export default SavedPlansScreen;