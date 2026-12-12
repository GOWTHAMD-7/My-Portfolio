import type { IncomingMessage, ServerResponse } from 'node:http';

const DEFAULT_USERNAME = 'GowthamD27';
const USERNAME_PATTERN = /^[a-zA-Z0-9_-]{1,30}$/;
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

function mapDifficulties(rows: GraphQLDifficultyRow[] | undefined) {
  const counts = { total: 0, easy: 0, medium: 0, hard: 0 };
  if (!rows) return counts;
  for (const row of rows) {
    const key = row.difficulty.toLowerCase();
    if (key === 'all') counts.total = row.count;
    else if (key === 'easy') counts.easy = row.count;
    else if (key === 'medium') counts.medium = row.count;
    else if (key === 'hard') counts.hard = row.count;
  }
  return counts;
}

function computeMaxStreak(calendar: Record<string, number>): number {
  const days = Object.keys(calendar)
    .filter((k) => (Number(calendar[k]) || 0) > 0)
    .map((k) => Math.floor(Number(k) / 86400))
    .filter(Number.isFinite)
    .sort((a, b) => a - b);

  if (days.length === 0) return 0;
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

async function fetchFromGraphQL(username: string) {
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
    throw new Error(`LeetCode GraphQL returned ${response.status}`);
  }

  const json = (await response.json()) as {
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
  };

  const user = json.data?.matchedUser;
  if (!user) {
    throw new Error(`User "${username}" not found`);
  }

  let calendar: Record<string, number> = {};
  try {
    if (user.userCalendar?.submissionCalendar) {
      calendar = JSON.parse(user.userCalendar.submissionCalendar) as Record<string, number>;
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
}

async function fetchFromPublicProxy(username: string) {
  const response = await fetch(`${PUBLIC_PROXY_BASE}/${encodeURIComponent(username)}`);
  if (!response.ok) {
    throw new Error(`LeetCode proxy returned ${response.status}`);
  }
  const d = (await response.json()) as {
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
  };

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

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const requested = url.searchParams.get('username')?.trim() || DEFAULT_USERNAME;
    const username = USERNAME_PATTERN.test(requested) ? requested : DEFAULT_USERNAME;

    let stats;
    try {
      stats = await fetchFromGraphQL(username);
    } catch {
      stats = await fetchFromPublicProxy(username);
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.end(JSON.stringify(stats));
  } catch (error) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Failed to fetch LeetCode stats',
      }),
    );
  }
}
