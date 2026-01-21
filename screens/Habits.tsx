import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSmartHabitAdjustment, getSmallWinSuggestion } from '../services/geminiService';

export const SelectSmallWin = () => {
    const navigate = useNavigate();
    const [suggestion, setSuggestion] = useState<{name: string, duration: string, icon: string} | null>(null);

    useEffect(() => {
        // Mock Gemini Call or real call
        getSmallWinSuggestion('Health').then(setSuggestion);
    }, []);

    return (
       <div className="min-h-screen flex flex-col relative overflow-x-hidden max-w-md mx-auto">
           <div className="flex items-center p-4 justify-between sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-lg">
               <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                   <span className="material-symbols-outlined text-[24px] dark:text-white">arrow_back</span>
               </button>
               <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12 dark:text-white">Setup</h2>
           </div>
           <div className="flex flex-col gap-3 px-6 pb-6">
               <div className="flex gap-6 justify-between">
                   <p className="text-sm font-medium leading-normal opacity-60 dark:text-white">Step 2 of 4</p>
               </div>
               <div className="rounded-full bg-gray-200 dark:bg-white/10 h-1.5 w-full overflow-hidden">
                   <div className="h-full rounded-full bg-primary" style={{width: '50%'}}></div>
               </div>
           </div>
           <div className="flex-1 px-6 flex flex-col gap-8 pb-32">
               <div className="flex flex-col gap-3">
                   <h1 className="tracking-tight text-[32px] font-bold leading-[1.15] dark:text-white">Choose your first Small Win</h1>
                   <p className="text-base font-normal leading-relaxed opacity-80 dark:text-gray-300">
                       Based on your focus on <span className="font-bold text-green-700 dark:text-primary">Health</span>, pick one tiny action to start today.
                   </p>
               </div>
               <div className="flex flex-col gap-4">
                   <div onClick={() => navigate('/confirm-habit')} className="group relative flex items-center gap-4 bg-white dark:bg-white/5 p-4 rounded-xl border-2 border-primary shadow-[0_4px_12px_rgba(43,238,43,0.15)] cursor-pointer transition-all active:scale-[0.99]">
                       <div className="absolute -top-3 left-6 bg-primary text-[#102210] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                           Recommended
                       </div>
                       <div className="flex items-center justify-center rounded-lg bg-primary/20 text-green-800 dark:text-primary shrink-0 size-14">
                           <span className="material-symbols-outlined text-[28px]">{suggestion ? suggestion.icon : 'water_drop'}</span>
                       </div>
                       <div className="flex flex-col flex-1 justify-center py-1">
                           <p className="text-lg font-bold leading-snug dark:text-white">{suggestion ? suggestion.name : 'Loading...'}</p>
                           <p className="text-sm font-medium opacity-60 mt-0.5 dark:text-gray-400">{suggestion ? suggestion.duration : '...'} • Easy</p>
                       </div>
                       <div className="shrink-0 pr-1">
                           <div className="flex size-7 items-center justify-center rounded-full bg-primary text-[#102210]">
                               <span className="material-symbols-outlined text-[18px] font-bold">check</span>
                           </div>
                       </div>
                   </div>
               </div>
           </div>
            <div className="fixed bottom-0 left-0 right-0 p-4 pb-8 bg-gradient-to-t from-background-light via-background-light/95 to-transparent dark:from-background-dark dark:via-background-dark/95 pointer-events-none z-30 max-w-md mx-auto">
               <div className="pointer-events-auto">
                   <button onClick={() => navigate('/confirm-habit')} className="w-full h-14 bg-primary hover:bg-[#22d622] text-[#102210] font-bold text-lg rounded-xl shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                       Continue
                       <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                   </button>
               </div>
           </div>
       </div>
    );
};

export const ConfirmHabit = () => {
    const navigate = useNavigate();
    return (
       <div className="min-h-screen flex flex-col overflow-x-hidden max-w-md mx-auto">
           <header className="flex items-center p-4 pb-2 justify-between bg-background-light dark:bg-background-dark sticky top-0 z-10">
               <button onClick={() => navigate(-1)} className="text-text-main dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                   <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
               </button>
               <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
                   Confirm Your Plan
               </h2>
           </header>
           <main className="flex-1 flex flex-col px-4 pb-8 pt-2 gap-6 w-full">
               <div className="text-center px-4">
                   <h1 className="text-3xl font-extrabold text-text-main dark:text-white mb-2 tracking-tight">Ready to Launch?</h1>
                   <p className="text-text-secondary dark:text-white/70 text-base">You've built a solid foundation. Let's make it official.</p>
               </div>
               <div className="flex flex-col rounded-lg bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-none overflow-hidden relative group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                   <div className="p-5 flex items-stretch gap-4 relative z-10">
                       <div className="w-24 h-24 shrink-0 rounded-lg bg-center bg-cover bg-no-repeat shadow-inner" style={{backgroundImage: 'url("https://picsum.photos/200/200?random=4")'}}></div>
                       <div className="flex flex-col justify-center flex-1 gap-1">
                           <div className="flex justify-between items-start">
                               <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-xs font-bold bg-primary/20 text-green-800 dark:text-green-200 uppercase tracking-wide">
                                   Habit
                               </span>
                               <button onClick={() => navigate('/edit-habit')} className="text-primary hover:text-green-600 dark:hover:text-green-300 text-sm font-bold transition-colors">Edit</button>
                           </div>
                           <h3 className="text-text-main dark:text-white text-xl font-bold leading-tight mt-1">Read 10 Pages</h3>
                           <div className="flex items-center gap-1 mt-1 text-text-secondary dark:text-white/60">
                               <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                               <p className="text-sm font-medium">Daily Frequency</p>
                           </div>
                       </div>
                   </div>
               </div>
           </main>
           <footer className="mt-auto w-full bg-background-light dark:bg-background-dark p-4 pb-8 sticky bottom-0 z-20">
                <button onClick={() => navigate('/dashboard')} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-5 bg-primary hover:bg-[#22d122] active:scale-[0.98] transition-all text-[#052e05] text-lg font-bold leading-normal tracking-[0.015em] shadow-[0_4px_14px_rgba(43,238,43,0.4)]">
                    <span className="truncate">Start My Journey</span>
                    <span className="material-symbols-outlined ml-2 text-[24px]">arrow_forward</span>
                </button>
           </footer>
       </div>
    );
};

export const EditHabit = () => {
    const navigate = useNavigate();
    const [smartSuggestion, setSmartSuggestion] = useState<string>('');
    const [loading, setLoading] = useState(false);

    const handleSmartAdjust = async () => {
        setLoading(true);
        const suggestion = await getSmartHabitAdjustment("Read behavioral economics book", "10 pages");
        setSmartSuggestion(suggestion);
        setLoading(false);
    };

    return (
        <div className="relative flex h-full min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden bg-background-light dark:bg-background-dark shadow-xl">
            <header className="sticky top-0 z-10 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 justify-between border-b border-black/5 dark:border-white/5">
               <button onClick={() => navigate(-1)} className="text-[#111318] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors group">
                   <span className="material-symbols-outlined text-[24px]">close</span>
               </button>
               <h2 className="text-[#111318] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Edit Habit</h2>
           </header>
           <main className="flex-1 overflow-y-auto pb-24">
               <div className="p-4">
                   <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 border border-primary/10 dark:border-primary/20 p-5 shadow-sm">
                       <div className="absolute top-0 right-0 p-3 opacity-10">
                           <span className="material-symbols-outlined text-[80px] text-primary">auto_awesome</span>
                       </div>
                       <div className="relative z-10 flex flex-col gap-4">
                           <div className="flex items-center gap-2 text-primary dark:text-blue-400">
                               <span className="material-symbols-outlined text-[20px]">lightbulb</span>
                               <p className="text-sm font-semibold uppercase tracking-wide">Gemini Smart Adjustment</p>
                           </div>
                           <div className="space-y-1">
                               <p className="text-[#111318] dark:text-white text-base font-bold leading-tight">Struggling with consistency?</p>
                               {smartSuggestion ? (
                                   <p className="text-[#616f89] dark:text-gray-400 text-sm font-normal leading-relaxed animate-pulse">{smartSuggestion}</p>
                               ) : (
                                   <p className="text-[#616f89] dark:text-gray-400 text-sm font-normal leading-relaxed">Let AI analyze your streak and suggest a better goal.</p>
                               )}
                           </div>
                           <button 
                            onClick={handleSmartAdjust}
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary text-white h-10 px-4 text-sm font-medium shadow-md shadow-primary/20 transition-transform active:scale-[0.98] hover:bg-blue-600 disabled:opacity-50">
                               {loading ? (
                                   <span>Analyzing...</span>
                               ) : (
                                   <>
                                       <span>{smartSuggestion ? "Accept Change" : "Generate Suggestion"}</span>
                                       <span className="material-symbols-outlined text-[18px]">check</span>
                                   </>
                               )}
                           </button>
                       </div>
                   </div>
               </div>
               <div className="h-px bg-black/5 dark:bg-white/5 mx-4"></div>
               <div className="flex flex-col gap-6 p-4">
                    <div className="flex flex-col gap-2">
                       <label className="text-[#111318] dark:text-white text-sm font-medium leading-normal">Habit Name</label>
                       <div className="relative">
                           <input className="w-full rounded-lg border border-[#dbdfe6] dark:border-gray-700 bg-white dark:bg-[#1a2230] text-[#111318] dark:text-white h-12 px-4 text-base focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow placeholder:text-[#616f89]" type="text" defaultValue="Read behavioral economics book"/>
                           <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616f89]">
                               <span className="material-symbols-outlined text-[20px]">edit</span>
                           </div>
                       </div>
                   </div>
               </div>
           </main>
        </div>
    );
};