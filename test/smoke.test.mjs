import test from 'node:test';
import assert from 'node:assert/strict';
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

const options = (theme, mode) => ({
  theme,
  mode,
  siteLabel: 'astrogcards.dev',
  include: ['/**'],
  exclude: [],
  cards: new Map(),
});

const THEMES = [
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

for (const theme of THEMES) {
  for (const mode of ['light', 'dark']) {
    test(`renders ${theme} / ${mode} at 1200x630`, async () => {
      const png = await renderCard(card, options(theme, mode));
      assert.equal(png.subarray(1, 4).toString('ascii'), 'PNG');
      assert.equal(png.readUInt32BE(16), 1200);
      assert.equal(png.readUInt32BE(20), 630);
      assert.ok(png.length > 10_000, 'png should not be blank');
    });
  }
}

test('a card with no description, tags or overrides still renders', async () => {
  const png = await renderCard(
    { route: '/', title: 'Home' },
    options('headline', 'light'),
  );
  assert.equal(png.readUInt32BE(16), 1200);
});
