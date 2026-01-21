import { GoogleGenAI, Type } from "@google/genai";
import { GeminiInsight } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize specific models as per guidelines
// Basic Text Tasks: gemini-3-flash-preview
const genAI = new GoogleGenAI({ apiKey });

export const getSmartHabitAdjustment = async (habitName: string, currentGoal: string): Promise<string> => {
    if (!apiKey) return "Try reducing your goal by 20% for a week to rebuild momentum.";

    try {
        const response = await genAI.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `The user is struggling with the habit "${habitName}" with a current goal of "${currentGoal}". 
            Suggest a specific, smaller "micro-habit" or adjustment using behavioral psychology principles (like BJ Fogg's Tiny Habits).
            Keep it under 20 words.`,
        });
        return response.text || "Try reducing your goal by 50% for a week.";
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Try reducing your goal by 50% for a week to rebuild momentum.";
    }
};

export const getInsightForecast = async (streak: number, completionRate: number): Promise<GeminiInsight> => {
    if (!apiKey) {
        return {
            title: "Future You",
            message: "If you keep this up, you'll establish a permanent lifestyle change in 21 days.",
            type: 'forecast'
        };
    }

    try {
        const response = await genAI.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Analyze a user with a ${streak} day streak and ${completionRate}% completion rate.
            Generate a short, motivating 1-sentence forecast about their "Future Self" in 6 months.
            Return JSON with properties: title (string), message (string), type (string: 'forecast').`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        message: { type: Type.STRING },
                        type: { type: Type.STRING }
                    }
                }
            }
        });

        const text = response.text;
        if (!text) throw new Error("No response text");
        return JSON.parse(text) as GeminiInsight;

    } catch (error) {
        console.error("Gemini Insight Error:", error);
        return {
            title: "Future You",
            message: "Consistency is key. You're building a better version of yourself every day.",
            type: 'forecast'
        };
    }
};

export const getSmallWinSuggestion = async (category: string): Promise<{name: string, duration: string, icon: string}> => {
    if (!apiKey) {
        return { name: "Drink 1 glass of water", duration: "1 min", icon: "water_drop" };
    }

    try {
        const response = await genAI.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Suggest a very small, easy-to-do "Small Win" habit for the category: ${category}.
            Return JSON with: name (habit title), duration (e.g., "2 mins"), and icon (valid Material Symbol name like 'water_drop', 'spa', 'book').`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        duration: { type: Type.STRING },
                        icon: { type: Type.STRING }
                    }
                }
            }
        });
        
        const text = response.text;
        if (!text) throw new Error("No response");
        return JSON.parse(text);
    } catch (error) {
        return { name: "Take 3 deep breaths", duration: "1 min", icon: "air" };
    }
}