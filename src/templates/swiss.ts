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
 * International Typographic Style (Swiss grid): asymmetric 2-column poster,
 * Bauhaus geometric quadrant mark, vermilion accent and bold typography sized
 * for instant readability even at small thumbnail dimensions.
 */
export const swiss: OgTemplate = (card, options) => {
  const dark = options.mode === 'dark';
  const bg = dark ? '#0d0d0e' : '#f4f1ea';
  const ink = dark ? '#f4f1ea' : '#0f0f0f';
  const muted = dark ? '#9ca3af' : '#57534e';
  const rule = dark ? '#27272a' : '#18181b';
  const subtleRule = dark ? '#27272a' : '#d6d1c4';
  const red = dark ? '#ef3b2d' : '#d9261c';
  const kicker = tags(card, 1)[0] ?? 'edition';

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: bg,
        color: ink,
        fontFamily: SANS,
      },
      children: [
        // Top masthead bar
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              height: 78,
              borderBottom: `2px solid ${rule}`,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 48px',
                    borderRight: `2px solid ${rule}`,
                    fontFamily: MONO,
                    fontSize: 21,
                    letterSpacing: 3,
                    textTransform: 'uppercase',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', fontWeight: 700 },
                        children: options.siteLabel ?? 'astro-og-cards',
                      },
                    },
                    ...(card.date
                      ? [
                          {
                            type: 'div',
                            props: {
                              style: { display: 'flex', color: muted },
                              children: card.date,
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
                    width: 340,
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 28px',
                    boxSizing: 'border-box',
                    backgroundColor: red,
                    color: '#ffffff',
                    fontFamily: MONO,
                    fontSize: 21,
                    fontWeight: 700,
                    letterSpacing: 3.5,
                    textTransform: 'uppercase',
                  },
                  children: truncate(kicker, 14),
                },
              },
            ],
          },
        },

        // Middle 2-column Swiss poster grid
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flex: 1,
            },
            children: [
              // Left editorial headline column
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    padding: '48px 48px 36px 48px',
                    boxSizing: 'border-box',
                    borderRight: `2px solid ${rule}`,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 24,
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontSize: 66,
                                fontWeight: 700,
                                lineHeight: 1.04,
                                letterSpacing: -2.6,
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
                                      fontSize: 25,
                                      lineHeight: 1.45,
                                      color: muted,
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
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          paddingTop: 20,
                          borderTop: `1px solid ${subtleRule}`,
                          fontFamily: MONO,
                          fontSize: 20,
                          color: muted,
                        },
                        children: displayRoute(card.route),
                      },
                    },
                  ],
                },
              },

              // Right geometric poster column
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    width: 340,
                  },
                  children: [
                    // Bauhaus / Swiss geometric 2x2 art tile
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexWrap: 'wrap',
                          width: 340,
                          height: 340,
                          borderBottom: `2px solid ${rule}`,
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 170,
                                height: 170,
                                borderRight: `1px solid ${subtleRule}`,
                                borderBottom: `1px solid ${subtleRule}`,
                                boxSizing: 'border-box',
                                overflow: 'hidden',
                              },
                              children: [
                                {
                                  type: 'div',
                                  props: {
                                    style: {
                                      display: 'flex',
                                      width: 170,
                                      height: 170,
                                      borderTopLeftRadius: 170,
                                      backgroundColor: red,
                                    },
                                    children: '',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 170,
                                height: 170,
                                borderBottom: `1px solid ${subtleRule}`,
                                boxSizing: 'border-box',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: ink,
                              },
                              children: [
                                {
                                  type: 'div',
                                  props: {
                                    style: {
                                      display: 'flex',
                                      width: 68,
                                      height: 68,
                                      borderRadius: 34,
                                      backgroundColor: bg,
                                    },
                                    children: '',
                                  },
                                },
                              ],
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 170,
                                height: 170,
                                borderRight: `1px solid ${subtleRule}`,
                                boxSizing: 'border-box',
                                backgroundImage: `repeating-linear-gradient(135deg, ${ink} 0px, ${ink} 10px, transparent 10px, transparent 22px)`,
                              },
                              children: '',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 170,
                                height: 170,
                                boxSizing: 'border-box',
                                alignItems: 'center',
                                justifyContent: 'center',
                              },
                              children: [
                                {
                                  type: 'div',
                                  props: {
                                    style: {
                                      display: 'flex',
                                      width: 120,
                                      height: 120,
                                      borderRadius: 60,
                                      backgroundColor: red,
                                    },
                                    children: '',
                                  },
                                },
                              ],
                            },
                          },
                        ],
                      },
                    },

                    // Lower-right bold CTA / brand block (legible at thumbnail size)
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          gap: 10,
                          flex: 1,
                          padding: '28px 34px',
                          boxSizing: 'border-box',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontSize: 28,
                                fontWeight: 700,
                                letterSpacing: -0.8,
                                color: ink,
                              },
                              children: truncate(card.cta ?? 'Read more', 16),
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontFamily: MONO,
                                fontSize: 20,
                                fontWeight: 700,
                                color: red,
                              },
                              children: '->',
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
        },
      ],
    },
  };
};
