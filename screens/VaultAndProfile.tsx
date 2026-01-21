import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';

export const Vault = () => {
    const navigate = useNavigate();
    return (
       <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark pb-24">
            <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
               <div className="flex items-center gap-2">
                   <span className="material-symbols-outlined text-[#111811] dark:text-white" style={{fontSize: '28px'}}>lock</span>
                   <h1 className="text-xl font-bold tracking-tight dark:text-white">The Vault</h1>
               </div>
               <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                   <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">settings</span>
               </button>
           </header>
           <div className="px-4 py-6">
               <h2 className="text-3xl font-extrabold leading-tight mb-2 dark:text-white">3 Rewards Locked</h2>
               <p className="text-gray-600 dark:text-gray-400 font-medium">
                   You have earned <span className="text-green-600 dark:text-primary font-bold">0 mins</span> of entertainment today.
               </p>
           </div>
            <div className="mx-4 mb-6 p-4 rounded-xl bg-primary/10 border border-primary/20 flex gap-3 items-start">
               <span className="material-symbols-outlined text-green-700 dark:text-primary mt-0.5">lightbulb</span>
               <div className="flex-1">
                   <p className="text-sm font-bold text-green-900 dark:text-green-100 mb-1">Temptation Bundling</p>
                   <p className="text-xs text-green-800 dark:text-green-200 leading-relaxed">
                       Pair a "want" (like TikTok) with a "should" (like Spanish). Complete the habit to unlock the reward.
                   </p>
               </div>
           </div>
           <div className="flex flex-col gap-5 px-4">
                <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-gray-800">
                   <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gray-300 dark:bg-gray-700"></div>
                   <div className="p-5 pl-7">
                       <div className="flex justify-between items-center mb-4">
                           <div className="flex flex-col items-center gap-2">
                               <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                   <span className="material-symbols-outlined">school</span>
                               </div>
                               <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Give</span>
                           </div>
                           <div className="flex-1 flex flex-col items-center px-2">
                               <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium mb-1">UNLOCKS</span>
                               <div className="h-[2px] w-full bg-gray-200 dark:bg-gray-700 relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-gray-300 dark:text-gray-600">
                                       <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                   </div>
                               </div>
                           </div>
                           <div className="flex flex-col items-center gap-2 relative">
                               <div className="relative h-12 w-12">
                                   <div className="absolute inset-0 rounded-full overflow-hidden bg-black ring-2 ring-gray-200 dark:ring-gray-700 flex items-center justify-center">
                                       <span className="material-symbols-outlined text-white/50">smartphone</span>
                                   </div>
                                   <div className="absolute inset-0 flex items-center justify-center z-10">
                                       <span className="material-symbols-outlined text-white drop-shadow-md">lock</span>
                                   </div>
                               </div>
                               <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Get</span>
                           </div>
                       </div>
                       <div className="flex justify-between items-end mb-3">
                           <div>
                               <h3 className="text-lg font-bold text-[#111811] dark:text-white">Spanish Lesson</h3>
                               <p className="text-sm text-gray-500 dark:text-gray-400">15 min session</p>
                           </div>
                       </div>
                       <button className="w-full h-12 rounded-xl bg-[#111811] dark:bg-white text-white dark:text-[#111811] font-bold text-base flex items-center justify-center gap-2 hover:bg-black/80 dark:hover:bg-gray-200 transition-colors">
                           <span className="material-symbols-outlined">timer</span>
                           Start Timer
                       </button>
                   </div>
               </div>
           </div>
           <BottomNav />
       </div>
    );
};

export const Profile = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark pb-20 max-w-md mx-auto">
            <header className="flex items-center justify-between p-4 pb-2 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md z-10">
               <h1 className="text-2xl font-bold tracking-tight text-[#111318] dark:text-white">Profile</h1>
               <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
                   <span className="material-symbols-outlined dark:text-white">settings</span>
               </button>
           </header>
           <main className="flex-1 px-4 space-y-6">
               <div className="flex items-center gap-4 mt-2">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-20 ring-4 ring-white dark:ring-gray-800 shadow-lg" style={{backgroundImage: 'url("https://picsum.photos/100/100")'}}></div>
                    <div>
                       <h2 className="text-xl font-bold text-[#111318] dark:text-white">Alex Johnson</h2>
                       <p className="text-gray-500 text-sm">Free Plan</p>
                       <button onClick={() => navigate('/premium')} className="text-primary text-sm font-bold mt-1">Upgrade to Pro</button>
                    </div>
               </div>
               <div className="grid grid-cols-2 gap-3">
                   <div className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 text-center">
                       <span className="block text-2xl font-bold text-[#111318] dark:text-white">12</span>
                       <span className="text-xs text-gray-500 uppercase tracking-wide">Day Streak</span>
                   </div>
                   <div className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 text-center">
                       <span className="block text-2xl font-bold text-[#111318] dark:text-white">85%</span>
                       <span className="text-xs text-gray-500 uppercase tracking-wide">Completion</span>
                   </div>
               </div>
               <div className="flex flex-col gap-3">
                    <h3 className="text-lg font-bold text-[#111318] dark:text-white">Account</h3>
                    <button className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800">
                       <div className="flex items-center gap-3">
                           <span className="material-symbols-outlined text-gray-500">person</span>
                           <span className="dark:text-white">Personal Details</span>
                       </div>
                       <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </button>
                    <button onClick={() => navigate('/manage-habits')} className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800">
                       <div className="flex items-center gap-3">
                           <span className="material-symbols-outlined text-gray-500">list</span>
                           <span className="dark:text-white">Manage Habits</span>
                       </div>
                       <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </button>
               </div>
           </main>
           <BottomNav />
        </div>
    );
};

export const Celebration = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto">
           <div className="relative z-10 flex items-center p-4 justify-between">
               <div onClick={() => navigate('/dashboard')} className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition-colors">
                   <span className="material-symbols-outlined text-[#111811] dark:text-white" style={{fontSize: '24px'}}>close</span>
               </div>
           </div>
           <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 -mt-10">
               <div className="relative mb-10 w-full max-w-sm">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-primary/20 blur-[50px] rounded-full"></div>
                    <div className="relative flex items-center justify-center gap-4">
                       <div className="flex flex-col items-center gap-2 animate-[float_3s_ease-in-out_infinite]">
                           <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white dark:bg-[#1a2e1a] shadow-lg border border-black/5 dark:border-white/10">
                               <span className="material-symbols-outlined text-green-700 dark:text-green-400" style={{fontSize: '40px'}}>menu_book</span>
                           </div>
                           <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Done</span>
                       </div>
                       <div className="flex flex-col items-center justify-center text-primary">
                           <span className="material-symbols-outlined animate-pulse" style={{fontSize: '32px'}}>arrow_forward</span>
                       </div>
                       <div className="flex flex-col items-center gap-2">
                            <div className="relative flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-[#ffffff] to-[#f0fff0] dark:from-[#2a3e2a] dark:to-[#1a2e1a] shadow-xl shadow-primary/20 border-2 border-primary">
                               <div className="absolute -top-3 -right-3 bg-primary text-[#111811] text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                                   UNLOCKED
                               </div>
                               <span className="material-symbols-outlined text-[#ff0000] dark:text-[#ff4444]" style={{fontSize: '48px'}}>smart_display</span>
                           </div>
                           <span className="text-xs font-bold text-primary uppercase tracking-wider">Reward</span>
                       </div>
                    </div>
               </div>
               <h1 className="text-[#111811] dark:text-white tracking-tight text-[32px] font-extrabold leading-tight text-center mb-3">
                   Habit Crushed!
               </h1>
               <p className="text-gray-600 dark:text-gray-300 text-lg font-normal leading-relaxed text-center max-w-xs">
                   Great job reading! You earned <span className="font-bold text-[#111811] dark:text-white">15 mins</span> of YouTube time.
               </p>
           </div>
           <div className="relative z-10 w-full p-4 pb-8 flex flex-col gap-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark">
               <button onClick={() => navigate('/dashboard')} className="w-full cursor-pointer flex items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary hover:bg-[#25d625] transition-colors shadow-lg shadow-primary/25 active:scale-[0.98] transform duration-100">
                   <span className="text-[#111811] text-lg font-bold leading-normal tracking-[0.015em]">Enjoy Now</span>
                   <span className="material-symbols-outlined ml-2 text-[#111811]" style={{fontSize: '20px'}}>open_in_new</span>
               </button>
           </div>
        </div>
    );
};