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
 * Architectural / engineering blueprint: dual-density drafting grid, corner
 * registration marks, CAD schematic diagram and clean high-contrast typography.
 */
export const blueprint: OgTemplate = (card, options) => {
  const dark = options.mode === 'dark';
  const bg = dark ? '#07111f' : '#0f3982';
  const ink = '#f8fafc';
  const subInk = dark ? 'rgba(226, 232, 240, 0.80)' : 'rgba(241, 245, 249, 0.84)';
  const accent = dark ? '#38bdf8' : '#93c5fd';
  const strongLine = dark ? 'rgba(56, 189, 248, 0.42)' : 'rgba(191, 219, 254, 0.48)';
  const softLine = dark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(191, 219, 254, 0.22)';
  const gridMinor = dark ? 'rgba(56, 189, 248, 0.06)' : 'rgba(255, 255, 255, 0.07)';
  const gridMajor = dark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(255, 255, 255, 0.15)';
  const kicker = tags(card, 1)[0];

  const cornerMark = (top?: number, bottom?: number, left?: number, right?: number) => ({
    type: 'div',
    props: {
      style: {
        position: 'absolute',
        top,
        bottom,
        left,
        right,
        width: 24,
        height: 24,
        display: 'flex',
        borderTop: top !== undefined ? `2px solid ${accent}` : undefined,
        borderBottom: bottom !== undefined ? `2px solid ${accent}` : undefined,
        borderLeft: left !== undefined ? `2px solid ${accent}` : undefined,
        borderRight: right !== undefined ? `2px solid ${accent}` : undefined,
      },
      children: '',
    },
  });

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        position: 'relative',
        padding: 36,
        boxSizing: 'border-box',
        backgroundColor: bg,
        backgroundImage:
          `linear-gradient(0deg, ${gridMajor} 1px, transparent 1px), ` +
          `linear-gradient(90deg, ${gridMajor} 1px, transparent 1px), ` +
          `linear-gradient(0deg, ${gridMinor} 1px, transparent 1px), ` +
          `linear-gradient(90deg, ${gridMinor} 1px, transparent 1px)`,
        backgroundSize: '160px 160px, 160px 160px, 40px 40px, 40px 40px',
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
              position: 'relative',
              overflow: 'hidden',
              padding: '44px 52px',
              boxSizing: 'border-box',
              border: `1.5px solid ${strongLine}`,
            },
            children: [
              cornerMark(-1, undefined, -1, undefined),
              cornerMark(-1, undefined, undefined, -1),
              cornerMark(undefined, -1, -1, undefined),
              cornerMark(undefined, -1, undefined, -1),

              // Decorative CAD schematic on the right side
              {
                type: 'div',
                props: {
                  style: {
                    position: 'absolute',
                    right: -52,
                    top: 112,
                    width: 344,
                    height: 344,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          width: 316,
                          height: 316,
                          borderRadius: 158,
                          border: `1.5px solid ${softLine}`,
                          display: 'flex',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          width: 218,
                          height: 218,
                          borderRadius: 109,
                          border: `1.5px solid ${strongLine}`,
                          display: 'flex',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          width: 120,
                          height: 120,
                          border: `1.5px solid ${accent}`,
                          transform: 'rotate(45deg)',
                          display: 'flex',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          width: 344,
                          height: 1,
                          backgroundColor: softLine,
                          display: 'flex',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          width: 1,
                          height: 344,
                          backgroundColor: softLine,
                          display: 'flex',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: accent,
                          display: 'flex',
                        },
                        children: '',
                      },
                    },
                  ],
                },
              },

              // Clean top line (no boxed badges)
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: 20,
                    borderBottom: `1px solid ${softLine}`,
                    fontFamily: MONO,
                    fontSize: 21,
                    letterSpacing: 2,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', fontWeight: 700, color: ink },
                        children: options.siteLabel ?? 'astro-og-cards',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', color: accent },
                        children: card.date ?? (kicker ? kicker.toUpperCase() : ''),
                      },
                    },
                  ],
                },
              },

              // Oversized main headline & lead copy
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20,
                    maxWidth: 820,
                    position: 'relative',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 64,
                          fontWeight: 700,
                          lineHeight: 1.06,
                          letterSpacing: -2.2,
                        },
                        children: truncate(card.title, 68),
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
                                lineHeight: 1.46,
                                color: subInk,
                                maxWidth: 720,
                              },
                              children: truncate(card.description, 112),
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },

              // Clean bottom strip
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 20,
                    borderTop: `1px solid ${softLine}`,
                    fontFamily: MONO,
                    fontSize: 20,
                    color: accent,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex' },
                        children: displayRoute(card.route),
                      },
                    },
                    ...(kicker
                      ? [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                letterSpacing: 3,
                                textTransform: 'uppercase',
                                color: ink,
                              },
                              children: truncate(kicker, 18),
                            },
                          },
                        ]
                      : []),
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
