import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readdir, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { astroOgCards } from '../dist/index.js';

const page = (title, description) =>
  `<!DOCTYPE html><html><head><title>${title}</title>` +
  `<meta name="description" content="${description}"></head><body></body></html>`;

const logger = { info() {}, warn() {}, debug() {}, error() {} };

test('maps routes to dist/og, strips the site suffix and skips /404', async () => {
  const dist = await mkdtemp(path.join(tmpdir(), 'og-cards-'));
  await mkdir(path.join(dist, 'blog', 'post'), { recursive: true });
  await writeFile(path.join(dist, 'index.html'), page('Home | Example', 'The home page'));
  await writeFile(
    path.join(dist, 'blog', 'post', 'index.html'),
    page('A post &amp; a note | Example', 'Post description'),
  );
  await writeFile(path.join(dist, '404.html'), page('Missing', 'Not found'));

  const integration = astroOgCards({ theme: 'minimal', siteLabel: 'Example' });
  await integration.hooks['astro:build:done']({
    dir: new URL(`file://${dist.replace(/\\/g, '/')}/`),
    pages: [{ pathname: '' }, { pathname: 'blog/post/' }, { pathname: '404/' }],
    logger,
  });

  const ogDir = path.join(dist, 'og');
  const files = (await readdir(ogDir, { recursive: true }))
    .map((file) => file.replace(/\\/g, '/'))
    .filter((file) => file.endsWith('.png'))
    .sort();

  assert.deepEqual(files, ['blog/post.png', 'index.png']);
  for (const file of files) {
    const png = await readFile(path.join(ogDir, file));
    assert.equal(png.subarray(1, 4).toString('ascii'), 'PNG');
  }
});
