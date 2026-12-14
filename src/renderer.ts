import satori from 'satori';
import type { SatoriOptions } from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFile } from 'node:fs/promises';
import type { OgCard, ResolvedOptions } from './types.js';
import { CARD_HEIGHT, CARD_WIDTH } from './templates/shared.js';
import { editorial } from './templates/editorial.js';
import { minimal } from './templates/minimal.js';
import { terminal } from './templates/terminal.js';
import { spotlight } from './templates/spotlight.js';
import { glyph } from './templates/glyph.js';
import { cta } from './templates/cta.js';
import { device } from './templates/device.js';
import { headline } from './templates/headline.js';
import { blueprint } from './templates/blueprint.js';
import { bento } from './templates/bento.js';
import { swiss } from './templates/swiss.js';
import { aurora } from './templates/aurora.js';

const templates = {
  terminal,
  editorial,
  minimal,
  spotlight,
  glyph,
  cta,
  device,
  headline,
  blueprint,
  bento,
  swiss,
  aurora,
} as const;

type LoadedFont = SatoriOptions['fonts'][number];

let fonts: Promise<LoadedFont[]> | undefined;

/** Fonts ship inside the package, so rendering never touches the network. */
function loadFonts(): Promise<LoadedFont[]> {
  fonts ??= Promise.all(
    (
      [
        ['Inter-Regular.woff', 'Inter', 400],
        ['Inter-Bold.woff', 'Inter', 700],
        ['JetBrainsMono-Regular.woff', 'JetBrains Mono', 400],
        ['JetBrainsMono-Bold.woff', 'JetBrains Mono', 700],
      ] as const
    ).map(async ([file, name, weight]) => ({
      name,
      weight,
      style: 'normal' as const,
      data: await readFile(new URL(`../fonts/${file}`, import.meta.url)),
    })),
  );
  return fonts;
}

export async function renderCard(card: OgCard, options: ResolvedOptions): Promise<Buffer> {
  const element = templates[options.theme](card, options);
  const svg = await satori(
    // OgNode is structurally a Satori/React element; only the nominal types differ.
    element as unknown as Parameters<typeof satori>[0],
    {
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      fonts: await loadFonts(),
      embedFont: true,
    },
  );

  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: CARD_WIDTH },
    font: { loadSystemFonts: false },
  })
    .render()
    .asPng();

  return Buffer.from(png);
}
