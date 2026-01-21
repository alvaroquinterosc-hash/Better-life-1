import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Onboarding1 = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden font-display">
            <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
            <div className="absolute bottom-[20%] left-[-10%] w-[250px] h-[250px] bg-blue-400/10 rounded-full blur-[80px] opacity-60 pointer-events-none"></div>
            <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-6 z-10">
                <div className="mb-8 p-4 bg-white dark:bg-white/5 rounded-2xl shadow-sm dark:shadow-none ring-1 ring-black/5 dark:ring-white/10">
                    <span className="material-symbols-outlined text-primary text-[40px]">spa</span>
                </div>
                <h1 className="text-[#111811] dark:text-white tracking-tight text-[32px] md:text-[40px] font-extrabold leading-[1.15] text-center mb-4">
                    Welcome to your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-primary">Better Life</span>
                </h1>
                <p className="text-[#111811]/70 dark:text-white/70 text-lg font-medium leading-relaxed text-center max-w-[320px]">
                    The self-driving path to personal growth with Gemini AI integration.
                </p>
            </div>
            <div className="w-full px-6 pb-8 md:pb-12 z-10 flex flex-col gap-4 max-w-md mx-auto">
                <button onClick={() => navigate('/onboarding-2')} className="flex w-full cursor-pointer items-center justify-center rounded-xl h-14 px-5 bg-primary hover:bg-[#22d622] transition-colors text-[#111811] text-lg font-bold tracking-tight shadow-lg shadow-primary/20">
                    Get Started
                </button>
                <div className="h-1"></div>
                <div className="grid grid-cols-1 gap-3">
                    <button className="flex w-full cursor-pointer items-center justify-center rounded-xl h-12 px-5 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/15 transition-colors text-[#111811] dark:text-white text-base font-bold tracking-tight">
                        Continue with Apple
                    </button>
                    <button className="flex w-full cursor-pointer items-center justify-center rounded-xl h-12 px-5 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/15 transition-colors text-[#111811] dark:text-white text-base font-bold tracking-tight">
                        Continue with Google
                    </button>
                </div>
                <div className="mt-6 flex items-center justify-center gap-1.5 opacity-60">
                    <span className="material-symbols-outlined text-sm dark:text-white">lock</span>
                    <p className="text-xs font-medium text-[#111811] dark:text-white">Privacy by Default. We never sell your data.</p>
                </div>
            </div>
        </div>
    );
};

export const Onboarding2 = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto">
            <div className="w-full flex justify-center pt-8 pb-2 opacity-60">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-primary">eco</span>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase dark:text-white">Better Life</span>
                </div>
            </div>
            <div className="flex-1 w-full flex flex-col justify-center items-center px-6 py-4 relative">
                    <div className="relative w-full h-full max-h-[50vh] rounded-2xl overflow-hidden bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-900/10 dark:to-transparent flex items-center justify-center">
                    <div className="w-full h-full bg-contain bg-center bg-no-repeat" style={{backgroundImage: 'url("https://picsum.photos/400/600?random=1")'}}></div>
                </div>
            </div>
            <div className="w-full flex flex-col items-center bg-background-light dark:bg-background-dark z-10 px-6 pb-6 pt-2 rounded-t-3xl">
                <div className="w-full text-center pb-3 pt-2">
                    <h1 className="text-[#111811] dark:text-white tracking-tight text-[32px] md:text-[36px] font-extrabold leading-[1.1]">
                        Growth, <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 dark:from-blue-300 dark:to-blue-500">Autopilot</span>
                    </h1>
                </div>
                <div className="w-full text-center pb-8 max-w-[280px]">
                    <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-relaxed">
                        Stop fighting your willpower. Let our behavioral AI engine drive your habits.
                    </p>
                </div>
                <div className="w-full flex justify-center pb-4">
                    <button onClick={() => navigate('/onboarding-3')} className="w-full max-w-[320px] cursor-pointer items-center justify-center rounded-xl h-14 px-6 bg-primary text-[#102210] text-lg font-bold leading-normal tracking-wide hover:brightness-105 active:scale-[0.98] transition-all flex gap-2 shadow-lg shadow-primary/20">
                        <span>One-Tap Setup</span>
                        <span className="material-symbols-outlined text-[20px] font-bold">bolt</span>
                    </button>
                </div>
                <div className="w-full text-center pb-6">
                    <button onClick={() => navigate('/choose-category')} className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        Customize manually
                    </button>
                </div>
                <div className="flex gap-2 items-center justify-center pb-4">
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></div>
                    <div className="h-1.5 w-6 rounded-full bg-primary"></div>
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></div>
                </div>
            </div>
        </div>
    );
};

export const Onboarding3 = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl bg-white dark:bg-[#102210]">
            <div className="w-full p-6 pt-12 flex justify-center">
                <div className="w-full aspect-[4/3] rounded-2xl bg-cover bg-center overflow-hidden relative shadow-sm" style={{backgroundImage: 'url("https://picsum.photos/600/400?random=2")'}}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent dark:from-black/40"></div>
                </div>
            </div>
            <div className="px-6 pb-2">
                <h1 className="text-[#111811] dark:text-white tracking-tight text-[32px] font-extrabold leading-[1.15] text-left pb-3">
                    Build Habits Without the Effort
                </h1>
                <p className="text-[#618961] dark:text-gray-400 text-lg font-medium leading-normal text-left">
                    Behavioral economics doing the hard work for you.
                </p>
            </div>
            <div className="flex-1 flex flex-col gap-1 px-4 mt-6">
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-center rounded-full bg-[#eefcee] dark:bg-primary/10 shrink-0 size-12 text-green-700 dark:text-primary">
                        <span className="material-symbols-outlined text-[28px]">bolt</span>
                    </div>
                    <div className="flex flex-col justify-center pt-1">
                        <p className="text-[#111811] dark:text-white text-base font-bold leading-tight mb-1">Proactive</p>
                        <p className="text-[#618961] dark:text-gray-400 text-sm font-normal leading-normal">Anticipates your needs before you do.</p>
                    </div>
                </div>
                    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-center rounded-full bg-[#eefcee] dark:bg-primary/10 shrink-0 size-12 text-green-700 dark:text-primary">
                        <span className="material-symbols-outlined text-[28px]">fingerprint</span>
                    </div>
                    <div className="flex flex-col justify-center pt-1">
                        <p className="text-[#111811] dark:text-white text-base font-bold leading-tight mb-1">Personal</p>
                        <p className="text-[#618961] dark:text-gray-400 text-sm font-normal leading-normal">Adapts to your unique psychology.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-center rounded-full bg-[#eefcee] dark:bg-primary/10 shrink-0 size-12 text-green-700 dark:text-primary">
                        <span className="material-symbols-outlined text-[28px]">encrypted</span>
                    </div>
                    <div className="flex flex-col justify-center pt-1">
                        <p className="text-[#111811] dark:text-white text-base font-bold leading-tight mb-1">Private</p>
                        <p className="text-[#618961] dark:text-gray-400 text-sm font-normal leading-normal">Your data stays on your device.</p>
                    </div>
                </div>
            </div>
            <div className="p-6 mt-auto pb-8">
                <button onClick={() => navigate('/choose-category')} className="w-full bg-primary hover:bg-[#22d122] transition-colors text-[#0a180a] text-lg font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                    Get Started
                    <span className="material-symbols-outlined text-xl font-bold">arrow_forward</span>
                </button>
            </div>
        </div>
    );
};

export const ChooseCategory = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
            <div className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm pt-4 px-4 pb-2">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-[#111811] dark:text-white">
                        <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
                    </button>
                    <div className="flex flex-col items-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">Step 1 of 3</span>
                    </div>
                    <div className="size-10"></div>
                </div>
                <div className="flex w-full flex-row items-center justify-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-[#111811] dark:bg-primary"></div>
                    <div className="h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-white/10"></div>
                    <div className="h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-white/10"></div>
                </div>
            </div>
            <div className="flex-1 flex flex-col px-6 pt-4 pb-24">
                <h1 className="text-[#111811] dark:text-white text-[32px] font-extrabold leading-tight tracking-tight mb-2">
                    What aspect of your life needs focus today?
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-base font-medium mb-8">
                    Select one area to start your habit formation journey.
                </p>
                <div className="grid grid-cols-2 gap-4">
                    <div onClick={() => navigate('/select-small-win')} className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-light dark:bg-surface-dark border-2 border-primary shadow-sm cursor-pointer transition-all duration-200 hover:shadow-md">
                        <div className="absolute top-3 right-3 text-primary opacity-100 transition-opacity">
                            <span className="material-symbols-outlined filled">check_circle</span>
                        </div>
                        <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
                            <span className="material-symbols-outlined" style={{fontSize: '32px'}}>favorite</span>
                        </div>
                        <p className="text-[#111811] dark:text-white text-lg font-bold leading-normal text-center">Health</p>
                    </div>
                        <div className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-light dark:bg-surface-dark border-2 border-transparent hover:border-gray-200 dark:hover:border-white/20 shadow-sm cursor-pointer transition-all duration-200 hover:shadow-md">
                        <div className="size-14 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-700 dark:text-gray-300 mb-1 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            <span className="material-symbols-outlined" style={{fontSize: '32px'}}>bolt</span>
                        </div>
                        <p className="text-[#111811] dark:text-white text-lg font-bold leading-normal text-center">Productivity</p>
                    </div>
                </div>
            </div>
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pointer-events-none flex justify-center w-full max-w-md mx-auto">
                <div className="w-full pointer-events-auto">
                    <button onClick={() => navigate('/select-small-win')} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary hover:bg-green-400 active:scale-[0.98] transition-all shadow-lg shadow-green-500/20 text-[#111811] text-lg font-bold leading-normal tracking-wide">
                        <span className="truncate">Continue</span>
                    </button>
                </div>
            </div>
        </div>
    );
};