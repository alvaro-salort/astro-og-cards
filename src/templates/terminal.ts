import type { OgTemplate } from '../types.js';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  MONO,
  colors,
  displayRoute,
  tags,
  truncate,
} from './shared.js';

/**
 * Monochrome console / CRT look: hairline frame, faint scanlines, a shell
 * prompt and a monospace title.
 */
export const terminal: OgTemplate = (card, options) => {
  const c = colors(options.mode);
  const list = tags(card, 4);

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        padding: 44,
        boxSizing: 'border-box',
        backgroundColor: c.bg,
        color: c.ink,
        fontFamily: MONO,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '100%',
              padding: 44,
              boxSizing: 'border-box',
              border: `2px solid ${c.line}`,
              backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 4px)`,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 24,
                    color: c.muted,
                  },
                  children: [
                    { type: 'div', props: { style: { display: 'flex' }, children: 'astro-og-cards' } },
                    { type: 'div', props: { style: { display: 'flex' }, children: '1200 x 630' } },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20,
                    maxWidth: 960,
                    overflow: 'hidden',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', fontSize: 28, color: c.muted },
                        children: `> ${displayRoute(card.route)}`,
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 58,
                          fontWeight: 700,
                          lineHeight: 1.1,
                          letterSpacing: -1.5,
                        },
                        children: truncate(card.title, 76),
                      },
                    },
                    ...(card.description
                      ? [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontSize: 27,
                                lineHeight: 1.45,
                                color: c.muted,
                              },
                              children: truncate(card.description, 108),
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 22,
                    color: c.muted,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', gap: 18 },
                        children: (list.length ? list : ['no tags']).map((tag) => ({
                          type: 'div',
                          props: { style: { display: 'flex' }, children: `[ ${tag} ]` },
                        })),
                      },
                    },
                    {
                      type: 'div',
                      props: { style: { display: 'flex' }, children: options.siteLabel ?? '' },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };
};
