import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface CachedHero {
  id: number;
  name: string;
  slug: string;
  images?: { md?: string; lg?: string };
  biography?: { publisher?: string };
}

let cachedHeroes: CachedHero[] | null = null;
let cachedHeroesAt = 0;
const HERO_CACHE_TTL_MS = 1000 * 60 * 30;

async function getHeroesDataset(): Promise<CachedHero[]> {
  if (cachedHeroes && Date.now() - cachedHeroesAt < HERO_CACHE_TTL_MS) {
    return cachedHeroes;
  }
  const resp = await fetch(
    'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json',
    { signal: AbortSignal.timeout(7000) },
  );
  if (!resp.ok) {
    throw new Error(`Hero catalog upstream returned ${resp.status}`);
  }
  const data = (await resp.json()) as CachedHero[];
  cachedHeroes = Array.isArray(data) ? data : [];
  cachedHeroesAt = Date.now();
  return cachedHeroes;
}

function sanitizeSearchQuery(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[^a-zA-Z0-9\s\-_'.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get('/api/web-search', async (req, res) => {
    const query = sanitizeSearchQuery(req.query.q);
    const mode = req.query.mode === 'avatars' ? 'avatars' : 'banners';
    const rawPage = Number(req.query.page ?? 1);
    const page = Number.isFinite(rawPage) ? Math.max(1, Math.min(5, Math.floor(rawPage))) : 1;

    if (!query) {
      res.status(400).json({ error: 'Enter a search term (e.g. Batman, Avengers, Star Wars).' });
      return;
    }

    try {
      const results: Array<{
        id: string;
        title: string;
        imageUrl: string;
        resolution: string;
        source: string;
      }> = [];

      if (mode === 'avatars') {
        // 1. Search 560+ real comic/movie/anime characters from Akabab Superhero API (jsDelivr)
        try {
          const heroes = await getHeroesDataset();
          const lower = query.toLowerCase();
          const matched = heroes
            .filter(
              (h) =>
                h.name.toLowerCase().includes(lower) ||
                (h.biography?.publisher ?? '').toLowerCase().includes(lower),
            )
            .slice(0, 12);
          for (const h of matched) {
            const img = h.images?.md || h.images?.lg;
            if (img && img.startsWith('https://')) {
              results.push({
                id: `live-hero-${h.id}`,
                title: h.name,
                imageUrl: img,
                resolution: 'Portrait',
                source: h.biography?.publisher || 'Web Hero DB',
              });
            }
          }
        } catch {
          // Continue to Wallhaven fallback
        }

        // 2. Also query Wallhaven SFW artwork for broader franchises (Disney, WB, Anime, Gaming)
        try {
          const whUrl = `https://wallhaven.cc/api/v1/search?q=${encodeURIComponent(query)}&purity=100&sorting=favorites&page=${page}`;
          const whRes = await fetch(whUrl, { signal: AbortSignal.timeout(7000) });
          if (whRes.ok) {
            const whData = (await whRes.json()) as {
              data?: Array<{ id: string; thumbs?: { large?: string }; resolution?: string }>;
            };
            for (const item of (whData.data ?? []).slice(0, 12)) {
              if (item.thumbs?.large?.startsWith('https://')) {
                results.push({
                  id: `live-wh-av-${item.id}`,
                  title: `${query} Web Art`,
                  imageUrl: item.thumbs.large,
                  resolution: item.resolution || 'HD',
                  source: 'Web Art',
                });
              }
            }
          }
        } catch {
          // Return whatever we gathered
        }
      } else {
        // Ultra-wide 16:9 / 21:9 SFW banners from Wallhaven
        const whUrl = `https://wallhaven.cc/api/v1/search?q=${encodeURIComponent(query)}&purity=100&sorting=favorites&ratios=16x9,21x9&page=${page}`;
        const whRes = await fetch(whUrl, { signal: AbortSignal.timeout(7000) });
        if (!whRes.ok) {
          res.status(502).json({ error: 'Web banner search is temporarily busy. Please try again.' });
          return;
        }
        const whData = (await whRes.json()) as {
          data?: Array<{ id: string; thumbs?: { large?: string }; resolution?: string }>;
        };
        for (const item of (whData.data ?? []).slice(0, 18)) {
          if (item.thumbs?.large?.startsWith('https://')) {
            results.push({
              id: `live-wh-bn-${item.id}`,
              title: `${query} Banner`,
              imageUrl: item.thumbs.large,
              resolution: item.resolution || '16:9 HD',
              source: 'Web HD',
            });
          }
        }
      }

      res.json({ query, mode, results });
    } catch {
      res.status(502).json({ error: 'Could not reach web image directory right now.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ChibiKit Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
