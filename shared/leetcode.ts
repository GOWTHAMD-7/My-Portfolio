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

export async function fetchLeetCodeStats(username: string): Promise<LeetCodeStats> {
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
}
