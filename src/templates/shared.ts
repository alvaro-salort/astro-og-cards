import type { OgCard, OgMode } from '../types.js';

export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 630;

export const SANS = 'Inter';
export const MONO = 'JetBrains Mono';

interface Palette {
  bg: string;
  ink: string;
  muted: string;
  line: string;
}

const palette: Record<OgMode, Palette> = {
  light: { bg: '#f7f7f4', ink: '#12120f', muted: '#6f6f66', line: '#dcdcd2' },
  dark: { bg: '#0e100f', ink: '#e9ede8', muted: '#8b948d', line: '#272c28' },
};

export function colors(mode: OgMode): Palette {
  return palette[mode];
}

/** Cards are fixed-size, so long copy is cut instead of overflowing the layout. */
export function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 3).trimEnd()}...`;
}

export function displayRoute(route: string): string {
  return route === '/' ? '/' : route.replace(/\/+$/, '');
}

export function tags(card: OgCard, limit: number): string[] {
  return (card.tags ?? []).map((tag) => tag.trim()).filter(Boolean).slice(0, limit);
}

export function footer(card: OgCard, options: { siteLabel?: string; color: string; mono?: boolean }) {
  const family = options.mono ? MONO : SANS;
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        fontFamily: family,
        fontSize: 22,
        color: options.color,
      },
      children: [
        { type: 'div', props: { style: { display: 'flex' }, children: displayRoute(card.route) } },
        {
          type: 'div',
          props: { style: { display: 'flex' }, children: options.siteLabel ?? 'og-cards' },
        },
      ],
    },
  };
}
