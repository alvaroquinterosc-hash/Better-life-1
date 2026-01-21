export interface Habit {
    id: string;
    name: string;
    category: 'Health' | 'Productivity' | 'Mindfulness' | 'Learning';
    frequency: string;
    duration: string;
    streak: number;
    completed: boolean;
    icon: string;
}

export interface UserStats {
    streak: number;
    totalDays: number;
    completionRate: number;
    badges: Badge[];
}

export interface Badge {
    id: string;
    name: string;
    icon: string;
    isNew?: boolean;
}

export interface GeminiInsight {
    title: string;
    message: string;
    type: 'forecast' | 'motivation' | 'warning';
}

export enum LoadingState {
    IDLE = 'IDLE',
    LOADING = 'LOADING',
    SUCCESS = 'SUCCESS',
    ERROR = 'ERROR'
}