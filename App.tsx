import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Onboarding1, Onboarding2, Onboarding3, ChooseCategory } from './screens/Onboarding';
import { Dashboard, SmartBudget } from './screens/Dashboard';
import { SelectSmallWin, ConfirmHabit, EditHabit } from './screens/Habits';
import { Vault, Profile, Celebration } from './screens/VaultAndProfile';
import { Insights } from './screens/Insights';

// Simple Activity Placeholder to reduce file count
const Activity = () => {
    return <div className="p-4 text-center dark:text-white">Activity Screen (Placeholder)</div>;
};

// Simple Premium Placeholder
const Premium = () => {
    return <div className="p-4 text-center dark:text-white">Premium Screen (Placeholder)</div>;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
    return (
        <HashRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Onboarding1 />} />
                <Route path="/onboarding-2" element={<Onboarding2 />} />
                <Route path="/onboarding-3" element={<Onboarding3 />} />
                <Route path="/choose-category" element={<ChooseCategory />} />
                <Route path="/select-small-win" element={<SelectSmallWin />} />
                <Route path="/confirm-habit" element={<ConfirmHabit />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/smart-budget" element={<SmartBudget />} />
                <Route path="/vault" element={<Vault />} />
                <Route path="/celebration" element={<Celebration />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/manage-habits" element={<Profile />} /> {/* Redirecting manage to profile for brevity */}
                <Route path="/edit-habit" element={<EditHabit />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/premium" element={<Premium />} />
                <Route path="/activity" element={<Activity />} />
            </Routes>
        </HashRouter>
    );
};

export default App;