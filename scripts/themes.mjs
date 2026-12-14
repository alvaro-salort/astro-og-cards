import { writeFile, mkdir } from 'node:fs/promises';
import { renderCard } from '../dist/renderer.js';

const card = {
  route: '/blog/designing-with-constraints/',
  title: 'Designing with constraints: ship the smallest thing that works',
  description:
    'How a 1200x630 card gets from JSX-like nodes to a PNG at build time, without a headless browser.',
  tags: ['astro', 'og-images', 'satori'],
  date: '2026-12-13',
  cta: 'Read the post',
  highlight: 'ships Monday',
};

const themes = [
  'terminal',
  'editorial',
  'minimal',
  'spotlight',
  'glyph',
  'cta',
  'device',
  'headline',
  'blueprint',
  'bento',
  'swiss',
  'aurora',
];

await mkdir(new URL('../docs/themes/', import.meta.url), { recursive: true });
for (const theme of themes) {
  for (const mode of ['light', 'dark']) {
    const options = { theme, mode, siteLabel: 'astrogcards.dev', include: [], exclude: [], cards: new Map() };
    const png = await renderCard(card, options);
    await writeFile(new URL(`../docs/themes/${theme}-${mode}.png`, import.meta.url), png);
  }
}
console.log(`wrote ${themes.length * 2} screenshots to docs/themes`);
