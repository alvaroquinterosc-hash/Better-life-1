import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const isActive = (path: string) => location.pathname === path ? "text-primary dark:text-primary" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-200";

    return (
        <div className="fixed bottom-0 left-0 w-full z-30 bg-white/90 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 pb-safe">
            <div className="flex items-center justify-around h-16 px-2 max-w-md mx-auto">
                <button onClick={() => navigate('/dashboard')} className={`flex flex-col items-center justify-center gap-1 w-16 h-full ${isActive('/dashboard')}`}>
                    <span className="material-symbols-outlined">dashboard</span>
                    <span className="text-[10px] font-bold">Home</span>
                </button>
                <button onClick={() => navigate('/insights')} className={`flex flex-col items-center justify-center gap-1 w-16 h-full ${isActive('/insights')}`}>
                    <span className="material-symbols-outlined">bar_chart</span>
                    <span className="text-[10px] font-medium">Analytics</span>
                </button>
                <div className="relative -top-5">
                    <button onClick={() => navigate('/choose-category')} className="flex items-center justify-center size-14 rounded-full bg-[#111811] dark:bg-primary shadow-lg shadow-text-main/20 dark:shadow-primary/30 transition-transform active:scale-95 hover:scale-105">
                        <span className="material-symbols-outlined text-white dark:text-black" style={{fontSize: '32px'}}>add</span>
                    </button>
                </div>
                <button onClick={() => navigate('/vault')} className={`flex flex-col items-center justify-center gap-1 w-16 h-full ${isActive('/vault')}`}>
                    <span className="material-symbols-outlined">lock</span>
                    <span className="text-[10px] font-medium">Vault</span>
                </button>
                <button onClick={() => navigate('/profile')} className={`flex flex-col items-center justify-center gap-1 w-16 h-full ${isActive('/profile')}`}>
                    <span className="material-symbols-outlined">person</span>
                    <span className="text-[10px] font-medium">Profile</span>
                </button>
            </div>
        </div>
    );
};