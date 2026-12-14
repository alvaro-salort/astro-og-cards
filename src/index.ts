import type { AstroIntegration } from 'astro';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCard } from './renderer.js';
import type {
  AstroOgCardsOptions,
  OgCard,
  ResolvedOptions,
} from './types.js';

export type { AstroOgCardsOptions, OgCard, OgMode, OgTheme } from './types.js';

const DEFAULT_INCLUDE = ['/**'];
const DEFAULT_EXCLUDE = ['/404', '/404/**'];

export function astroOgCards(options: AstroOgCardsOptions = {}): AstroIntegration {
  return {
    name: 'astro-og-cards',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        const started = performance.now();
        const resolved = resolveOptions(options);
        const dist = fileURLToPath(dir);
        const ogDir = path.join(dist, 'og');

        // Stale cards from a previous build would otherwise linger.
        await fs.rm(ogDir, { recursive: true, force: true });

        const routes = pages
          .map((page) => page.pathname)
          // Endpoints such as /rss.xml are listed too; cards are for pages.
          .filter((route) => !/\.[a-z0-9]+$/i.test(route))
          .filter((route) => shouldRender(route, resolved));

        let generated = 0;
        const failed: string[] = [];

        await mapLimit(routes, 4, async (route) => {
          try {
            const html = await readPageHtml(dist, route);
            const png = await renderCard(buildCard(route, html, resolved), resolved);
            const target = path.join(ogDir, outputName(route));
            await fs.mkdir(path.dirname(target), { recursive: true });
            await fs.writeFile(target, png);
            generated += 1;
          } catch (error) {
            failed.push(route);
            logger.warn(`card failed for ${route}: ${(error as Error).message}`);
          }
        });

        const ms = Math.round(performance.now() - started);
        logger.info(
          `${generated} OG image${generated === 1 ? '' : 's'} -> dist/og in ${ms}ms ` +
            `(${resolved.theme}, ${resolved.mode})`,
        );
        if (failed.length > 0) {
          logger.warn(`${failed.length} card(s) skipped: ${failed.join(', ')}`);
        }
      },
    },
  };
}

export default astroOgCards;

function resolveOptions(options: AstroOgCardsOptions): ResolvedOptions {
  const cards = new Map<string, Partial<Omit<OgCard, 'route'>>>();
  for (const [route, meta] of Object.entries(options.cards ?? {})) {
    cards.set(normalizeRoute(route), meta);
  }

  return {
    theme: options.theme ?? 'minimal',
    mode: options.mode ?? 'light',
    siteLabel: options.siteLabel,
    include: (options.include ?? DEFAULT_INCLUDE).map(normalizeRoute),
    exclude: (options.exclude ?? DEFAULT_EXCLUDE).map(normalizeRoute),
    cards,
  };
}

function normalizeRoute(route: string): string {
  const trimmed = route.trim().replace(/\/+$/, '');
  return trimmed === '' ? '/' : `/${trimmed.replace(/^\/+/, '')}`;
}

const globCache = new Map<string, RegExp>();

/** Supports `*` (one segment) and `**` (any depth) — enough for route filters. */
function matchesGlob(route: string, pattern: string): boolean {
  let regex = globCache.get(pattern);
  if (!regex) {
    const source = pattern
      .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\*\*/g, '\u0000')
      .replace(/\*/g, '[^/]*')
      .replace(/\u0000/g, '.*');
    regex = new RegExp(`^${source}$`);
    globCache.set(pattern, regex);
  }
  return regex.test(route);
}

function shouldRender(route: string, options: ResolvedOptions): boolean {
  const normalized = normalizeRoute(route);
  const included = options.include.some((pattern) => matchesGlob(normalized, pattern));
  const excluded = options.exclude.some((pattern) => matchesGlob(normalized, pattern));
  return included && !excluded;
}

/** `dist/index.html` and `dist/blog/post/index.html` (both output formats). */
async function readPageHtml(dist: string, route: string): Promise<string> {
  const base = path.join(dist, route.replace(/^\/+/, ''));
  for (const candidate of [path.join(base, 'index.html'), `${base}.html`]) {
    try {
      return await fs.readFile(candidate, 'utf8');
    } catch {
      // try the next layout
    }
  }
  throw new Error('no HTML file found in dist');
}

/** `/` -> `index.png`, `/blog/my-post/` -> `blog/my-post.png`. */
function outputName(route: string): string {
  const normalized = normalizeRoute(route);
  const key = normalized === '/' ? 'index' : normalized.replace(/^\/+|\/+$/g, '');
  return `${key}.png`;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function fromCodePoint(code: number): string {
  return Number.isFinite(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
}

function attributeOf(tag: string, name: string): string | undefined {
  const match = new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i').exec(tag);
  return match?.[2] ?? match?.[3];
}

/** Reads meta tags without pulling an HTML parser into the build. */
function metaReader(html: string) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]);
  return (key: string): string | undefined => {
    for (const tag of tags) {
      const name = (attributeOf(tag, 'property') ?? attributeOf(tag, 'name'))?.toLowerCase();
      if (name === key) return decodeEntities(attributeOf(tag, 'content') ?? '');
    }
    return undefined;
  };
}

function buildCard(route: string, html: string, options: ResolvedOptions): OgCard {
  const meta = metaReader(html);
  const override = options.cards.get(normalizeRoute(route));

  const pageTitle = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1];
  const rawTitle =
    override?.title ?? meta('og:title') ?? (pageTitle ? decodeEntities(pageTitle) : undefined);

  const description = override?.description ?? meta('og:description') ?? meta('description');
  const keywords = meta('keywords');

  return {
    route: normalizeRoute(route),
    title: stripSiteSuffix(rawTitle?.trim() || fallbackTitle(route, options.siteLabel), options),
    description: description?.trim() || undefined,
    tags:
      override?.tags ??
      (keywords
        ? keywords
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean)
            .slice(0, 4)
        : undefined),
    date: override?.date ?? meta('article:published_time')?.slice(0, 10),
    cta: override?.cta,
    highlight: override?.highlight,
  };
}

/** Drops a trailing `| Site` / `— Site`, which only makes sense in a browser tab. */
function stripSiteSuffix(title: string, options: ResolvedOptions): string {
  if (!options.siteLabel) return title;
  const label = options.siteLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return title.replace(new RegExp(`\\s*[|\\u2013\\u2014-]\\s*${label}$`, 'i'), '');
}

function fallbackTitle(route: string, siteLabel?: string): string {
  const segment = route.split('/').filter(Boolean).pop();
  if (!segment) return siteLabel ?? 'Home';
  return segment
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

async function mapLimit<T>(items: T[], limit: number, task: (item: T) => Promise<void>): Promise<void> {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) await task(items[cursor++]!);
  });
  await Promise.all(workers);
}
