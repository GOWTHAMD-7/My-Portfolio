import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fetchLeetCodeStats } from './shared/leetcode';

function leetcodeDevApiPlugin(): Plugin {
  return {
    name: 'leetcode-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        try {
          const url = new URL(req.url || '/', 'http://localhost');
          const requested = url.searchParams.get('username')?.trim() || 'GowthamD27';
          const username = /^[a-zA-Z0-9_-]{1,30}$/.test(requested) ? requested : 'GowthamD27';
          const stats = await fetchLeetCodeStats(username);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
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
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), leetcodeDevApiPlugin()],
  server: {
    port: 5176,
    strictPort: true,
  },
});
