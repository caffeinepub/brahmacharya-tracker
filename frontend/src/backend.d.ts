import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Progress {
    lastReset: Time;
    totalDays: bigint;
    streakDays: bigint;
}
export interface Mantra {
    meaning: string;
    name: string;
    transliteration: string;
    category: string;
    benefits: string;
    sanskrit: string;
}
export interface Quote {
    quoteText: string;
    author: string;
}
export type Time = bigint;
export interface Guidance {
    recommendations: Array<string>;
    message: string;
    personalized: boolean;
}
export interface Story {
    title: string;
    content: string;
    source: string;
    themes: Array<string>;
    lesson: string;
}
export interface backendInterface {
    getAllMantras(): Promise<Array<Mantra>>;
    getAllQuotes(): Promise<Array<Quote>>;
    getAllStories(): Promise<Array<Story>>;
    getMantraByCategory(category: string): Promise<Array<Mantra>>;
    getMotivationForRelapse(reason: string): Promise<string>;
    getProgress(): Promise<Progress>;
    getRandomMantra(): Promise<Mantra>;
    getRandomQuote(): Promise<Quote>;
    getRandomStory(): Promise<Story>;
    getSpiritualGuidance(_userInput: string): Promise<Guidance>;
    getStoriesByTheme(theme: string): Promise<Array<Story>>;
    getUrgeCopingStrategy(trigger: string): Promise<string>;
    incrementStreak(): Promise<void>;
    resetStreak(): Promise<void>;
}
