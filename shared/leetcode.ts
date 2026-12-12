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

const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';
const PUBLIC_PROXY_BASE = 'https://leetcode-api-faisalshohag.vercel.app';

const PROFILE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        activeYears
        submissionCalendar
      }
    }
    allQuestionsCount {
      difficulty
      count
    }
  }
`;

interface GraphQLDifficultyRow {
  difficulty: string;
  count: number;
}

interface GraphQLResponse {
  data?: {
    matchedUser?: {
      username?: string;
      profile?: { ranking?: number | null };
      submitStats?: { acSubmissionNum?: GraphQLDifficultyRow[] };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
        activeYears?: number[];
        submissionCalendar?: string;
      };
    } | null;
    allQuestionsCount?: GraphQLDifficultyRow[];
  };
}

interface PublicProxyResponse {
  totalSolved?: number;
  totalQuestions?: number;
  easySolved?: number;
  totalEasy?: number;
  mediumSolved?: number;
  totalMedium?: number;
  hardSolved?: number;
  totalHard?: number;
  ranking?: number;
  submissionCalendar?: Record<string, number> | string;
}

function mapDifficulties(rows: GraphQLDifficultyRow[] | undefined): DifficultyCounts {
  const counts: DifficultyCounts = { total: 0, easy: 0, medium: 0, hard: 0 };
  if (!rows) {
    return counts;
  }
  for (const row of rows) {
    const key = row.difficulty.toLowerCase();
    if (key === 'all') counts.total = row.count;
    else if (key === 'easy') counts.easy = row.count;
    else if (key === 'medium') counts.medium = row.count;
    else if (key === 'hard') counts.hard = row.count;
  }
  return counts;
}

export function computeMaxStreak(calendar: Record<string, number>): number {
  const days = Object.keys(calendar)
    .filter((k) => (Number(calendar[k]) || 0) > 0)
    .map((k) => Math.floor(Number(k) / 86400))
    .filter(Number.isFinite)
    .sort((a, b) => a - b);

  if (days.length === 0) {
    return 0;
  }

  let best = 1;
  let current = 1;
  for (let i = 1; i < days.length; i += 1) {
    if (days[i] === days[i - 1] + 1) {
      current += 1;
      if (current > best) best = current;
    } else if (days[i] > days[i - 1] + 1) {
      current = 1;
    }
  }
  return best;
}

export async function fetchPublicLeetCodeProxy(
  username: string,
  signal?: AbortSignal,
): Promise<LeetCodeStats> {
  const response = await fetch(`${PUBLIC_PROXY_BASE}/${encodeURIComponent(username)}`, { signal });
  if (!response.ok) {
    throw new Error(`Public LeetCode proxy returned ${response.status}`);
  }
  const d = (await response.json()) as PublicProxyResponse;
  if (typeof d.totalSolved !== 'number') {
    throw new Error('Invalid LeetCode proxy payload');
  }

  let calendar: Record<string, number> = {};
  if (typeof d.submissionCalendar === 'string') {
    try {
      calendar = JSON.parse(d.submissionCalendar) as Record<string, number>;
    } catch {
      calendar = {};
    }
  } else if (d.submissionCalendar && typeof d.submissionCalendar === 'object') {
    calendar = d.submissionCalendar;
  }

  const totalSubmissions = Object.values(calendar).reduce((sum, count) => sum + (Number(count) || 0), 0);

  return {
    username,
    ranking: typeof d.ranking === 'number' ? d.ranking : null,
    solved: {
      total: d.totalSolved ?? 0,
      easy: d.easySolved ?? 0,
      medium: d.mediumSolved ?? 0,
      hard: d.hardSolved ?? 0,
    },
    totals: {
      total: d.totalQuestions ?? 0,
      easy: d.totalEasy ?? 0,
      medium: d.totalMedium ?? 0,
      hard: d.totalHard ?? 0,
    },
    streak: computeMaxStreak(calendar),
    totalActiveDays: Object.keys(calendar).length,
    activeYears: [],
    calendar,
    totalSubmissions,
    fetchedAt: new Date().toISOString(),
    isLive: true,
  };
}

export async function fetchLeetCodeStats(username: string): Promise<LeetCodeStats> {
  try {
    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0',
      },
      body: JSON.stringify({
        query: PROFILE_QUERY,
        variables: { username },
      }),
    });

    if (!response.ok) {
      throw new Error(`LeetCode API returned ${response.status}`);
    }

    const json = (await response.json()) as GraphQLResponse;
    const user = json.data?.matchedUser;
    if (!user) {
      throw new Error(`LeetCode user "${username}" not found`);
    }

    let calendar: Record<string, number> = {};
    try {
      const raw = user.userCalendar?.submissionCalendar;
      if (raw) {
        calendar = JSON.parse(raw) as Record<string, number>;
      }
    } catch {
      calendar = {};
    }

    const totalSubmissions = Object.values(calendar).reduce((sum, count) => sum + (Number(count) || 0), 0);

    return {
      username: user.username || username,
      ranking: user.profile?.ranking ?? null,
      solved: mapDifficulties(user.submitStats?.acSubmissionNum),
      totals: mapDifficulties(json.data?.allQuestionsCount),
      streak: user.userCalendar?.streak ?? 0,
      totalActiveDays: user.userCalendar?.totalActiveDays ?? 0,
      activeYears: user.userCalendar?.activeYears ?? [],
      calendar,
      totalSubmissions,
      fetchedAt: new Date().toISOString(),
      isLive: true,
    };
  } catch {
    return fetchPublicLeetCodeProxy(username);
  }
}
