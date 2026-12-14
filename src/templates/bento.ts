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
 * Modular Bento-grid layout: bold hero card on the left paired with a vibrant
 * graphic feature tile and compact CTA bar on the right. Zero micro-badges so
 * the composition stays crisp at small social preview sizes.
 */
export const bento: OgTemplate = (card, options) => {
  const dark = options.mode === 'dark';
  const canvas = dark ? '#09090b' : '#ebe9e1';
  const surface = dark ? '#131317' : '#ffffff';
  const border = dark ? '#24242b' : '#dcd8cc';
  const ink = dark ? '#fafafa' : '#111113';
  const muted = dark ? '#9ca3af' : '#65645d';
  const ctaBg = dark ? '#fafafa' : '#111113';
  const ctaInk = dark ? '#09090b' : '#ffffff';
  const ctaArrowBg = dark ? '#27272a' : '#2b2b30';
  const ctaArrowInk = '#ffffff';

  const kicker = tags(card, 1)[0] ?? 'featured';
  const section =
    displayRoute(card.route)
      .split('/')
      .filter(Boolean)[0]
      ?.toUpperCase() ?? 'HOME';
  const featureHeadline = truncate(card.highlight ?? section, 14);
  const featureSub = card.date ?? options.siteLabel ?? '';
  const action = card.cta ?? 'Read the post';

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        gap: 18,
        padding: 28,
        boxSizing: 'border-box',
        backgroundColor: canvas,
        color: ink,
        fontFamily: SANS,
      },
      children: [
        // Left main hero tile
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
              padding: 48,
              boxSizing: 'border-box',
              backgroundColor: surface,
              border: `1.5px solid ${border}`,
              borderRadius: 28,
            },
            children: [
              // Clean brand header (no pill border)
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    fontFamily: MONO,
                    fontSize: 21,
                    fontWeight: 700,
                    color: ink,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          width: 11,
                          height: 11,
                          borderRadius: 6,
                          backgroundColor: '#6366f1',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex' },
                        children: options.siteLabel ?? 'astro-og-cards',
                      },
                    },
                  ],
                },
              },

              // Large headline & description
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 22,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 58,
                          fontWeight: 700,
                          lineHeight: 1.07,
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
                                fontSize: 25,
                                lineHeight: 1.45,
                                color: muted,
                              },
                              children: truncate(card.description, 108),
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },

              // Clean route footer
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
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

        // Right column: 2 bold, balanced tiles
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              width: 348,
            },
            children: [
              // Top graphic feature tile
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    padding: 34,
                    boxSizing: 'border-box',
                    borderRadius: 28,
                    position: 'relative',
                    overflow: 'hidden',
                    backgroundImage: dark
                      ? 'linear-gradient(145deg, #4338ca 0%, #6d28d9 52%, #db2777 100%)'
                      : 'linear-gradient(145deg, #1e1b4b 0%, #4338ca 55%, #7c3aed 100%)',
                    color: '#ffffff',
                  },
                  children: [
                    // Decorative translucent geometry
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          right: -56,
                          top: -56,
                          width: 240,
                          height: 240,
                          borderRadius: 120,
                          border: '28px solid rgba(255,255,255,0.12)',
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
                          right: -20,
                          bottom: -70,
                          width: 180,
                          height: 180,
                          borderRadius: 90,
                          backgroundColor: 'rgba(255,255,255,0.10)',
                          display: 'flex',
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
                          fontSize: 18,
                          fontWeight: 700,
                          letterSpacing: 3,
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.78)',
                        },
                        children: truncate(kicker, 14),
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                fontSize: 52,
                                fontWeight: 700,
                                letterSpacing: -2,
                                lineHeight: 1.02,
                              },
                              children: featureHeadline,
                            },
                          },
                          ...(featureSub
                            ? [
                                {
                                  type: 'div',
                                  props: {
                                    style: {
                                      display: 'flex',
                                      fontFamily: MONO,
                                      fontSize: 18,
                                      color: 'rgba(255,255,255,0.78)',
                                    },
                                    children: featureSub,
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

              // Bottom tactile CTA bar
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    height: 108,
                    padding: '0 22px 0 32px',
                    boxSizing: 'border-box',
                    backgroundColor: ctaBg,
                    color: ctaInk,
                    borderRadius: 28,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 27,
                          fontWeight: 700,
                          letterSpacing: -0.6,
                        },
                        children: truncate(action, 16),
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 54,
                          height: 54,
                          borderRadius: 27,
                          backgroundColor: ctaArrowBg,
                          color: ctaArrowInk,
                          fontFamily: MONO,
                          fontSize: 24,
                          fontWeight: 700,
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
  };
};
