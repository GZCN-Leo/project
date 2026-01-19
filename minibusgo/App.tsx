import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import MapScreen from './screens/MapScreen';
import SearchScreen from './screens/SearchScreen';
import RoutesScreen from './screens/RoutesScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import StationDetailScreen from './screens/StationDetailScreen';
import ReportScreen from './screens/ReportScreen';
import LoginScreen from './screens/LoginScreen';
import ProfileScreen from './screens/ProfileScreen';
import RewardsScreen from './screens/RewardsScreen';
import RewardDetailScreen from './screens/RewardDetailScreen';
import SettingsScreen from './screens/SettingsScreen';
import OnBoardScreen from './screens/OnBoardScreen';
import RecentHistoryScreen from './screens/RecentHistoryScreen';
import MyRedemptionsScreen from './screens/MyRedemptionsScreen';
import RedeemVoucherScreen from './screens/RedeemVoucherScreen';
import SavedPlansScreen from './screens/SavedPlansScreen';
import RouteComparisonScreen from './screens/RouteComparisonScreen';
import BoardingStatusScreen from './screens/BoardingStatusScreen';
import RouteDetailScreen from './screens/RouteDetailScreen';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  // Hide bottom nav on specific full-screen flows
  const hideNav = [
    '/search', 
    '/report', 
    '/login', 
    '/onboard', 
    '/rewards', 
    '/settings',
    '/recent-history',
    '/my-redemptions',
    '/redeem-voucher',
    // '/boarding-status', // Removed to show global nav
    // '/route-comparison' // Removed to show global nav
    // '/saved-plans' // Intentionally keep nav for Saved Plans to match Screenshot (shows nav at bottom)
  ].some(path => location.pathname.startsWith(path));

  return (
    <div className="h-full w-full bg-bg-light relative flex flex-col font-sans text-gray-900 overflow-hidden">
      <main className={`flex-1 w-full relative overflow-hidden ${!hideNav ? 'mb-[84px]' : ''}`}>
        {children}
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<MapScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/routes" element={<RoutesScreen />} />
          <Route path="/favorites" element={<FavoritesScreen />} />
          <Route path="/recent-history" element={<RecentHistoryScreen />} />
          <Route path="/station/:id" element={<StationDetailScreen />} />
          <Route path="/report" element={<ReportScreen />} />
          
          {/* New Routes */}
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/rewards" element={<RewardsScreen />} />
          <Route path="/rewards/:id" element={<RewardDetailScreen />} />
          <Route path="/my-redemptions" element={<MyRedemptionsScreen />} />
          <Route path="/redeem-voucher" element={<RedeemVoucherScreen />} />
          <Route path="/onboard" element={<OnBoardScreen />} />
          <Route path="/saved-plans" element={<SavedPlansScreen />} />
          <Route path="/route-comparison" element={<RouteComparisonScreen />} />
          <Route path="/boarding-status" element={<BoardingStatusScreen />} />
          <Route path="/route-detail" element={<RouteDetailScreen />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;