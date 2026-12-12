export interface DifficultyCounts {
    total: number;
    easy: number;
    medium: number;
    hard: number;
}
export interface LeetCodeStats {
    username: string;
    ranking: number | null;
    solved: DifficultyCounts;
    totals: DifficultyCounts;
    streak: number;
    totalActiveDays: number;
    activeYears: number[];
    calendar: Record<string, number>;
    totalSubmissions: number;
    fetchedAt: string;
    isLive: boolean;
}
export declare function computeMaxStreak(calendar: Record<string, number>): number;
export declare function fetchPublicLeetCodeProxy(username: string, signal?: AbortSignal): Promise<LeetCodeStats>;
export declare function fetchLeetCodeStats(username: string): Promise<LeetCodeStats>;
