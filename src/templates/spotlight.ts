import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, MONO, SANS, displayRoute, tags, truncate } from './shared.js';

/**
 * Gradient capsule: copy on the left, a stacked "sticker" mark on the right.
 * Neither the mark nor the palette is borrowed from the usual OG card clones.
 */
export const spotlight: OgTemplate = (card, options) => {
  const label = tags(card, 1)[0] ?? 'open graph';
  const soft = 'rgba(255,255,255,0.74)';

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 64,
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        color: '#ffffff',
        fontFamily: SANS,
        backgroundImage:
          'linear-gradient(135deg, #5b21b6 0%, #9333ea 48%, #db2777 100%)',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: MONO,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: soft,
            },
            children: [
              { type: 'div', props: { style: { display: 'flex' }, children: truncate(label, 26) } },
              {
                type: 'div',
                props: { style: { display: 'flex' }, children: displayRoute(card.route) },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 48,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                    maxWidth: 660,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 72,
                          fontWeight: 700,
                          lineHeight: 1.05,
                          letterSpacing: -2.5,
                        },
                        children: truncate(card.title, 48),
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
                                color: soft,
                              },
                              children: truncate(card.description, 88),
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
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 296,
                    height: 296,
                    position: 'relative',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          width: 280,
                          height: 280,
                          borderRadius: 72,
                          backgroundColor: 'rgba(255,255,255,0.18)',
                        },
                        children: '',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 280,
                          height: 280,
                          borderRadius: 72,
                          backgroundColor: '#ffffff',
                          position: 'relative',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 150,
                                height: 150,
                                borderRadius: 75,
                                border: '16px solid #9333ea',
                              },
                              children: '',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                position: 'absolute',
                                right: 44,
                                bottom: 44,
                                width: 48,
                                height: 48,
                                borderRadius: 24,
                                backgroundColor: '#db2777',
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
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 22,
              color: soft,
              fontFamily: MONO,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', gap: 16 },
                  children: (tags(card, 3).length ? tags(card, 3) : ['og', '1200x630']).map(
                    (tag) => ({ type: 'div', props: { style: { display: 'flex' }, children: `#${tag}` } }),
                  ),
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
  };
};
