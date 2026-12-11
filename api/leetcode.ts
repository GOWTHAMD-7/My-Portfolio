import type { IncomingMessage, ServerResponse } from 'node:http';
import { fetchLeetCodeStats } from '../shared/leetcode';

const DEFAULT_USERNAME = 'GowthamD27';
const USERNAME_PATTERN = /^[a-zA-Z0-9_-]{1,30}$/;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const requested = url.searchParams.get('username')?.trim() || DEFAULT_USERNAME;
    const username = USERNAME_PATTERN.test(requested) ? requested : DEFAULT_USERNAME;

    const stats = await fetchLeetCodeStats(username);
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
