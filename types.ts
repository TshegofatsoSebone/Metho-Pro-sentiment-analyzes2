export enum Sentiment {
    Positive = 'Positive',
    Negative = 'Negative',
    Neutral = 'Neutral',
}

export interface SentimentResult {
    text: string;
    sentiment: Sentiment;
    confidence: number;
    keywords: string[];
    explanation: string;
}

export type AppView = 'analysis' | 'visualizations' | 'reports' | 'model';