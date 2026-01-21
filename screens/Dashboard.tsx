import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';

export const Dashboard = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden pb-24 max-w-md mx-auto">
            <div className="sticky top-0 z-20 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative group cursor-pointer" onClick={() => navigate('/profile')}>
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-white dark:ring-background-dark shadow-sm" style={{backgroundImage: 'url("https://picsum.photos/100/100")'}}></div>
                        <div className="absolute bottom-0 right-0 size-3 bg-primary rounded-full border-2 border-white dark:border-background-dark"></div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-medium text-text-light dark:text-gray-400">Good Morning,</span>
                        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Alex</h2>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                        <button onClick={() => navigate('/activity')} className="flex items-center justify-center rounded-full h-10 px-3 bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 gap-1.5 transition-transform active:scale-95">
                        <span className="material-symbols-outlined text-orange-500" style={{fontSize: '20px'}}>local_fire_department</span>
                        <span className="text-sm font-bold text-text-main dark:text-white">12</span>
                    </button>
                    <button className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 text-text-main dark:text-white transition-transform active:scale-95">
                        <span className="material-symbols-outlined" style={{fontSize: '24px'}}>settings</span>
                    </button>
                </div>
            </div>
            <div className="px-4 mt-2">
                <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-primary/10 dark:border-primary/5 p-5">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
                    <div className="flex flex-col gap-4 relative z-10">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col gap-1 pr-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="material-symbols-outlined text-primary" style={{fontSize: '18px'}}>calendar_month</span>
                                    <p className="text-primary-dark dark:text-primary text-xs font-bold uppercase tracking-wide">Time to Recharge?</p>
                                </div>
                                <p className="text-text-main dark:text-white text-base font-bold leading-tight">You have a 15min gap.</p>
                                <p className="text-text-light dark:text-gray-400 text-sm font-medium leading-normal mt-1">Perfect time for a quick Meditation session.</p>
                            </div>
                            <div className="w-16 h-16 bg-center bg-no-repeat bg-cover rounded-xl shrink-0 shadow-inner" style={{backgroundImage: 'url("https://picsum.photos/200/200?random=3")'}}></div>
                        </div>
                        <button className="flex w-full items-center justify-center rounded-xl h-10 bg-primary hover:bg-primary-dark text-black text-sm font-bold transition-colors shadow-sm shadow-primary/20 active:translate-y-0.5">
                            Start Meditation Now
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-6 px-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-text-main dark:text-white tracking-tight text-xl font-bold leading-tight">Smart Budget</h2>
                    <button onClick={() => navigate('/premium')} className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full border border-primary/20 font-semibold">Pro</button>
                </div>
                <div onClick={() => navigate('/smart-budget')} className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between gap-6 cursor-pointer">
                    <div className="relative size-32 shrink-0 flex items-center justify-center">
                        <svg className="size-full -rotate-90 transform" viewBox="0 0 100 100">
                            <circle className="text-gray-100 dark:text-gray-800" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                            <circle className="text-primary transition-all duration-1000 ease-out" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="88" strokeLinecap="round" strokeWidth="8"></circle>
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center text-center">
                            <span className="text-2xl font-bold text-text-main dark:text-white">65%</span>
                            <span className="text-[10px] font-medium text-text-light dark:text-gray-400 uppercase">Complete</span>
                        </div>
                    </div>
                    <div className="flex flex-col flex-1 gap-4">
                        <div>
                            <p className="text-text-light dark:text-gray-400 text-sm font-medium">Daily Energy</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-text-main dark:text-white">850</span>
                                <span className="text-xs text-text-light dark:text-gray-500">/ 1200 pts</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-text-light dark:text-gray-400 text-sm font-medium">Time Budget</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-text-main dark:text-white">3h</span>
                                <span className="text-xs text-text-light dark:text-gray-500">remaining</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
                <div className="mt-8 px-4 flex-1">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-text-main dark:text-white tracking-tight text-xl font-bold leading-tight">Today's Habits</h3>
                    <button onClick={() => navigate('/manage-habits')} className="text-primary text-sm font-bold hover:text-primary-dark">View All</button>
                </div>
                <div className="flex flex-col gap-3">
                        <div className="group flex items-center gap-4 p-3 pr-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
                        <div className="size-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0 text-blue-500 dark:text-blue-400">
                            <span className="material-symbols-outlined">self_improvement</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-text-main dark:text-white font-bold text-base truncate">Morning Meditation</h4>
                            <p className="text-text-light dark:text-gray-400 text-xs font-medium truncate">Mindfulness • 10 mins</p>
                        </div>
                        <button className="size-8 rounded-full border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-primary/10 hover:border-primary group-hover:border-primary transition-all">
                            <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-50" style={{fontSize: '20px'}}>check</span>
                        </button>
                    </div>
                        <div onClick={() => navigate('/celebration')} className="group flex items-center gap-4 p-3 pr-4 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm opacity-60 cursor-pointer">
                        <div className="size-12 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center shrink-0 text-purple-500 dark:text-purple-400">
                            <span className="material-symbols-outlined">menu_book</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-text-main dark:text-white font-bold text-base truncate line-through decoration-2 decoration-gray-300 dark:decoration-gray-600">Read 10 Pages</h4>
                            <p className="text-text-light dark:text-gray-400 text-xs font-medium truncate">Learning • Atomic Habits</p>
                        </div>
                        <button className="size-8 rounded-full bg-primary border-2 border-primary flex items-center justify-center text-black">
                            <span className="material-symbols-outlined" style={{fontSize: '20px'}}>check</span>
                        </button>
                    </div>
                </div>
                </div>
                <BottomNav />
        </div>
    );
};

export const SmartBudget = () => {
    const navigate = useNavigate();
    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-surface-light dark:bg-surface-dark shadow-2xl">
            <div className="flex flex-col gap-2 p-4 pb-2">
                <div className="flex items-center h-12 justify-between">
                    <button onClick={() => navigate(-1)} className="text-text-main dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined text-2xl">arrow_back</span>
                    </button>
                        <div className="flex items-center justify-end gap-2 bg-background-light dark:bg-background-dark px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/10">
                        <span className="material-symbols-outlined text-text-light dark:text-gray-400 text-sm">calendar_today</span>
                        <p className="text-text-light dark:text-gray-400 text-sm font-bold leading-normal tracking-wide shrink-0">Today</p>
                    </div>
                </div>
                <div className="flex justify-between items-end">
                    <h1 className="text-text-main dark:text-white tracking-tight text-[32px] font-bold leading-tight">Time Budget</h1>
                    <div className="flex items-center gap-1 mb-1">
                        <span className="block size-2 rounded-full bg-primary"></span>
                        <span className="text-xs font-medium text-text-light dark:text-gray-400">On Track</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center py-6 px-4 relative">
                <div className="relative size-64 flex items-center justify-center">
                    <svg className="size-full transform" viewBox="0 0 100 100">
                        <circle className="text-gray-200 dark:text-white/10" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeWidth="8"></circle>
                        <circle className="text-primary transition-all duration-1000 ease-in-out transform -rotate-90 origin-center" cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="163" strokeLinecap="round" strokeWidth="8"></circle>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <p className="text-text-light dark:text-gray-400 text-sm font-medium mb-1">Capacity</p>
                        <p className="text-text-main dark:text-white text-4xl font-extrabold tracking-tight">4h 30m</p>
                        <p className="text-primary font-bold text-sm mt-1 uppercase tracking-wider">Free Today</p>
                    </div>
                </div>
            </div>
            <div className="px-4 pb-6">
                <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col gap-1 rounded-2xl p-4 border border-gray-100 dark:border-white/10 bg-background-light dark:bg-white/5">
                        <span className="material-symbols-outlined text-text-light dark:text-gray-400 text-xl">schedule</span>
                        <p className="text-text-light dark:text-gray-400 text-xs font-medium leading-normal mt-1">Total Hours</p>
                        <p className="text-text-main dark:text-white tracking-tight text-xl font-bold leading-tight">14h</p>
                    </div>
                        <div className="flex flex-col gap-1 rounded-2xl p-4 border border-gray-100 dark:border-white/10 bg-background-light dark:bg-white/5">
                        <span className="material-symbols-outlined text-text-light dark:text-gray-400 text-xl">psychology</span>
                        <p className="text-text-light dark:text-gray-400 text-xs font-medium leading-normal mt-1">Deep Work</p>
                        <p className="text-text-main dark:text-white tracking-tight text-xl font-bold leading-tight">3h</p>
                    </div>
                        <div className="flex flex-col gap-1 rounded-2xl p-4 border border-gray-100 dark:border-white/10 bg-background-light dark:bg-white/5">
                        <span className="material-symbols-outlined text-text-light dark:text-gray-400 text-xl">event_available</span>
                        <p className="text-text-light dark:text-gray-400 text-xs font-medium leading-normal mt-1">Commitments</p>
                        <p className="text-text-main dark:text-white tracking-tight text-xl font-bold leading-tight">65%</p>
                    </div>
                </div>
            </div>
            <div className="h-px bg-gray-100 dark:bg-white/10 mx-4"></div>
                <div className="flex items-center justify-between px-4 pt-6 pb-2">
                <h2 className="text-text-main dark:text-white tracking-tight text-xl font-bold leading-tight">Smart Recommendations</h2>
                <button className="text-primary text-sm font-bold">See All</button>
            </div>
            <div className="flex flex-col gap-4 px-4 pb-8">
                    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm transition-all hover:shadow-md">
                    <div className="flex p-4 gap-4">
                        <div className="flex-1 flex flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <span className="bg-primary/20 text-primary-dark dark:text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Gap Found</span>
                                    <span className="text-text-light dark:text-gray-400 text-xs font-medium">2:00 PM</span>
                                </div>
                                <p className="text-text-main dark:text-white text-lg font-bold leading-tight">45m Free</p>
                                <p className="text-text-light dark:text-gray-400 text-sm font-normal leading-normal">Perfect time for your <span className="text-text-main dark:text-white font-semibold">Reading habit (15m)</span>.</p>
                            </div>
                            <button className="mt-auto flex w-fit cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-dark transition-colors px-4 py-2 text-text-main text-sm font-bold">
                                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                                <span>Schedule</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};