import type { OgTemplate } from '../types.js';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  MONO,
  SANS,
  displayRoute,
  tags,
  truncate,
} from './shared.js';

/**
 * Luminous aurora mesh with translucent glass card: atmospheric radial light
 * blooms behind a crisp bordered surface, keeping typography big and legible
 * even at small social-preview thumbnail sizes.
 */
export const aurora: OgTemplate = (card, options) => {
  const dark = options.mode === 'dark';
  const bg = dark ? '#05070e' : '#f4f6fb';
  const mesh = dark
    ? 'radial-gradient(circle at 12% 16%, rgba(99, 102, 241, 0.56) 0%, transparent 48%), ' +
      'radial-gradient(circle at 86% 22%, rgba(217, 70, 239, 0.44) 0%, transparent 46%), ' +
      'radial-gradient(circle at 72% 88%, rgba(6, 182, 212, 0.40) 0%, transparent 50%)'
    : 'radial-gradient(circle at 12% 16%, rgba(99, 102, 241, 0.30) 0%, transparent 48%), ' +
      'radial-gradient(circle at 88% 20%, rgba(244, 114, 182, 0.30) 0%, transparent 46%), ' +
      'radial-gradient(circle at 68% 90%, rgba(56, 189, 248, 0.30) 0%, transparent 50%)';

  const cardBg = dark ? 'rgba(13, 17, 29, 0.72)' : 'rgba(255, 255, 255, 0.78)';
  const cardBorder = dark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.10)';
  const ink = dark ? '#f8fafc' : '#0f172a';
  const muted = dark ? '#94a3b8' : '#475569';
  const accentGrad = 'linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #06b6d4 100%)';

  const kicker = tags(card, 1)[0];

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        padding: 44,
        boxSizing: 'border-box',
        backgroundColor: bg,
        backgroundImage: mesh,
        color: ink,
        fontFamily: SANS,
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
              height: '100%',
              padding: '50px 58px',
              boxSizing: 'border-box',
              borderRadius: 30,
              backgroundColor: cardBg,
              border: `1.5px solid ${cardBorder}`,
              position: 'relative',
              overflow: 'hidden',
            },
            children: [
              // Top luminous accent hairline
              {
                type: 'div',
                props: {
                  style: {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: 5,
                    backgroundImage: accentGrad,
                    display: 'flex',
                  },
                  children: '',
                },
              },

              // Minimal header row
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 14,
                                height: 14,
                                borderRadius: 7,
                                backgroundImage: accentGrad,
                              },
                              children: '',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontFamily: MONO,
                                fontSize: 22,
                                fontWeight: 700,
                                color: ink,
                              },
                              children: options.siteLabel ?? 'astro-og-cards',
                            },
                          },
                        ],
                      },
                    },
                    ...(kicker
                      ? [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontFamily: MONO,
                                fontSize: 20,
                                letterSpacing: 3,
                                textTransform: 'uppercase',
                                color: muted,
                              },
                              children: truncate(kicker, 18),
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },

              // Oversized hero title & description
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 22,
                    maxWidth: 960,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 74,
                          fontWeight: 700,
                          lineHeight: 1.04,
                          letterSpacing: -2.8,
                        },
                        children: truncate(card.title, 62),
                      },
                    },
                    ...(card.description
                      ? [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontSize: 26,
                                lineHeight: 1.45,
                                color: muted,
                                maxWidth: 860,
                              },
                              children: truncate(card.description, 110),
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },

              // Clean footer row
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: MONO,
                    fontSize: 21,
                    color: muted,
                  },
                  children: [
                    {
                      type: 'div',
                      props: { style: { display: 'flex' }, children: displayRoute(card.route) },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          color: ink,
                          fontWeight: 700,
                        },
                        children: card.cta ? `${card.cta} ->` : (card.date ?? ''),
                      },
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
