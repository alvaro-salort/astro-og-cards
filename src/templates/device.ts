import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, MONO, SANS, tags, truncate } from './shared.js';

/**
 * Product card: copy and a pill CTA on the left, a phone frame drawn purely
 * with divs on the right. No screenshot file to keep in sync.
 */
export const device: OgTemplate = (card, options) => {
  const eyebrow = tags(card, 1)[0] ?? 'product';
  const bars = [48, 78, 60, 104, 86, 110];

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        padding: '72px 72px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#eef2ff',
        color: '#1e1b4b',
        fontFamily: SANS,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              maxWidth: 620,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontFamily: MONO,
                    fontSize: 21,
                    letterSpacing: 5,
                    textTransform: 'uppercase',
                    color: '#4338ca',
                  },
                  children: truncate(eyebrow, 24),
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontSize: 76,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: -2.5,
                  },
                  children: truncate(card.title, 40),
                },
              },
              ...(card.description
                ? [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 28,
                          lineHeight: 1.45,
                          color: '#475569',
                          maxWidth: 560,
                        },
                        children: truncate(card.description, 82),
                      },
                    },
                  ]
                : []),
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    alignSelf: 'flex-start',
                    padding: '18px 32px',
                    marginTop: 6,
                    borderRadius: 999,
                    backgroundColor: '#4338ca',
                    color: '#ffffff',
                    fontSize: 26,
                    fontWeight: 700,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex' },
                        children: truncate(card.cta ?? 'Open the app', 20),
                      },
                    },
                    { type: 'div', props: { style: { display: 'flex' }, children: '->' } },
                  ],
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              right: 76,
              top: 96,
              display: 'flex',
              flexDirection: 'column',
              width: 300,
              height: 610,
              borderRadius: 46,
              border: '10px solid #1e1b4b',
              backgroundColor: '#ffffff',
              overflow: 'hidden',
              boxSizing: 'border-box',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    flex: 1,
                    padding: 18,
                    boxSizing: 'border-box',
                    backgroundImage: 'linear-gradient(165deg, #e0e7ff 0%, #f8faff 100%)',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignSelf: 'center',
                          width: 86,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#1e1b4b',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: 20,
                          fontWeight: 700,
                          color: '#1e1b4b',
                        },
                        children: [
                          { type: 'div', props: { style: { display: 'flex' }, children: 'Weekly reach' } },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                padding: '4px 10px',
                                borderRadius: 999,
                                backgroundColor: '#dcfce7',
                                color: '#15803d',
                                fontSize: 14,
                                fontWeight: 700,
                              },
                              children: '+18%',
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
                          alignItems: 'flex-end',
                          gap: 10,
                          height: 150,
                          padding: '16px 14px',
                          boxSizing: 'border-box',
                          borderRadius: 20,
                          backgroundColor: '#ffffff',
                          border: '1px solid #e0e7ff',
                        },
                        children: bars.map((height, index) => ({
                          type: 'div',
                          props: {
                            style: {
                              display: 'flex',
                              width: 26,
                              height,
                              borderRadius: 8,
                              backgroundColor: '#4338ca',
                              opacity: index === bars.length - 1 ? 1 : 0.35,
                            },
                            children: '',
                          },
                        })),
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12,
                          padding: 14,
                          borderRadius: 20,
                          backgroundColor: '#ffffff',
                          border: '1px solid #e0e7ff',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: { display: 'flex', alignItems: 'center', gap: 12 },
                              children: [
                                {
                                  type: 'div',
                                  props: {
                                    style: {
                                      display: 'flex',
                                      width: 28,
                                      height: 28,
                                      borderRadius: 14,
                                      backgroundColor: '#c7d2fe',
                                    },
                                    children: '',
                                  },
                                },
                                {
                                  type: 'div',
                                  props: {
                                    style: { display: 'flex', fontSize: 16, color: '#4338ca' },
                                    children: 'New signup',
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
                                width: '88%',
                                height: 10,
                                borderRadius: 5,
                                backgroundColor: '#e2e8f0',
                              },
                              children: '',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: '60%',
                                height: 10,
                                borderRadius: 5,
                                backgroundColor: '#e2e8f0',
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
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              bottom: 48,
              left: 72,
              display: 'flex',
              fontFamily: MONO,
              fontSize: 19,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: '#6366f1',
            },
            children: options.siteLabel ?? '',
          },
        },
      ],
    },
  };
};
