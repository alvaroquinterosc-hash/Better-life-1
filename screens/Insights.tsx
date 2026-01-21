import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { getInsightForecast } from '../services/geminiService';
import { GeminiInsight } from '../types';

export const Insights = () => {
    const navigate = useNavigate();
    const [insight, setInsight] = useState<GeminiInsight | null>(null);

    useEffect(() => {
        // Fetch AI insight on mount
        const fetchInsight = async () => {
            const data = await getInsightForecast(12, 89);
            setInsight(data);
        };
        fetchInsight();
    }, []);

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl border-x border-gray-100 dark:border-gray-800">
            <header className="flex items-center justify-between p-4 pb-2 bg-background-light dark:bg-background-dark sticky top-0 z-10">
               <div onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors cursor-pointer text-gray-900 dark:text-white">
                   <span className="material-symbols-outlined">arrow_back</span>
               </div>
               <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1 text-gray-900 dark:text-white">Insights & Motivation</h1>
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors cursor-pointer text-gray-900 dark:text-white">
                   <span className="material-symbols-outlined">notifications</span>
               </div>
           </header>
           <main className="flex-1 overflow-y-auto pb-32">
               <div className="p-4 pt-2">
                    <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#1A2E1A] p-5 shadow-sm border border-gray-100 dark:border-[#2a402a]">
                       <div className="flex flex-col justify-center flex-[3_3_0px] gap-2">
                           <div className="flex items-center gap-2">
                               <span className="bg-primary/20 text-green-800 dark:text-primary px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Gemini Forecast</span>
                           </div>
                           <h2 className="text-gray-900 dark:text-white text-xl font-bold leading-tight">{insight ? insight.title : "Analyzing..."}</h2>
                           <p className="text-gray-500 dark:text-gray-300 text-sm font-medium leading-relaxed">
                               {insight ? insight.message : "Crunching your numbers..."}
                           </p>
                       </div>
                   </div>
               </div>
               <div className="flex gap-3 px-4 py-2 overflow-x-auto no-scrollbar">
                   <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-xl bg-white dark:bg-[#1A2E1A] border border-gray-100 dark:border-[#2a402a] p-3 items-center text-center shadow-sm">
                       <span className="material-symbols-outlined text-green-600 dark:text-primary text-2xl">local_fire_department</span>
                       <p className="text-gray-900 dark:text-white text-2xl font-bold leading-none">12</p>
                       <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">Streak</p>
                   </div>
                    <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-xl bg-white dark:bg-[#1A2E1A] border border-gray-100 dark:border-[#2a402a] p-3 items-center text-center shadow-sm">
                       <span className="material-symbols-outlined text-green-600 dark:text-primary text-2xl">calendar_month</span>
                       <p className="text-gray-900 dark:text-white text-2xl font-bold leading-none">45</p>
                       <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">Total Days</p>
                   </div>
                    <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-xl bg-white dark:bg-[#1A2E1A] border border-gray-100 dark:border-[#2a402a] p-3 items-center text-center shadow-sm">
                       <span className="material-symbols-outlined text-green-600 dark:text-primary text-2xl">percent</span>
                       <p className="text-gray-900 dark:text-white text-2xl font-bold leading-none">89%</p>
                       <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">Done</p>
                   </div>
               </div>
               <div className="px-4 py-2 mt-2">
                    <button onClick={() => navigate('/premium')} className="w-full text-left relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-900 to-purple-900 dark:from-[#2e1065] dark:to-[#1e1b4b] p-5 shadow-lg border border-indigo-200/20 dark:border-indigo-500/30 group">
                       <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl"></div>
                       <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-indigo-500/20 blur-3xl"></div>
                       <div className="relative z-10 flex items-start justify-between">
                           <div className="flex gap-4">
                               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 shadow-inner">
                                   <span className="material-symbols-outlined text-purple-200 text-2xl">smart_toy</span>
                               </div>
                               <div className="flex flex-col gap-1">
                                   <div className="flex items-center gap-2">
                                       <h3 className="text-white text-lg font-bold leading-tight">AI Deep Analysis</h3>
                                       <span className="bg-gradient-to-r from-amber-200 to-yellow-400 text-yellow-900 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest shadow-sm">Premium</span>
                                   </div>
                                   <p className="text-indigo-100/80 text-sm font-medium leading-snug pr-4">
                                       Unlock hidden patterns in your behavior with personalized AI insights.
                                   </p>
                               </div>
                           </div>
                           <span className="material-symbols-outlined text-white/50 group-hover:translate-x-1 transition-transform">chevron_right</span>
                       </div>
                   </button>
               </div>
           </main>
           <BottomNav />
        </div>
    );
};