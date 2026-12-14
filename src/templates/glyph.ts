import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, MONO, displayRoute, tags, truncate } from './shared.js';

/**
 * Statement card: one oversized geometric target, one acid accent, everything
 * else near-black monospace. Built from rings, no emoji font required.
 */
export const glyph: OgTemplate = (card, options) => {
  const label = tags(card, 1)[0] ?? 'signal';

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 34,
        boxSizing: 'border-box',
        padding: 56,
        position: 'relative',
        backgroundColor: '#08090a',
        color: '#f4f4f5',
        fontFamily: MONO,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              top: 48,
              left: 56,
              display: 'flex',
              fontSize: 20,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#52525b',
            },
            children: displayRoute(card.route),
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 300,
              height: 300,
              borderRadius: 150,
              border: '2px solid #26282b',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 204,
                    height: 204,
                    borderRadius: 102,
                    border: '2px solid #3a3d40',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 112,
                          height: 112,
                          borderRadius: 56,
                          backgroundColor: '#d4ff3f',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                width: 38,
                                height: 38,
                                borderRadius: 19,
                                backgroundColor: '#08090a',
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
              alignItems: 'center',
              gap: 14,
              fontSize: 22,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#a1a1aa',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', width: 34, height: 2, backgroundColor: '#d4ff3f' },
                  children: '',
                },
              },
              { type: 'div', props: { style: { display: 'flex' }, children: truncate(label, 20) } },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', width: 34, height: 2, backgroundColor: '#d4ff3f' },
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
              maxWidth: 760,
              fontSize: 30,
              lineHeight: 1.4,
              textAlign: 'center',
              color: '#e4e4e7',
            },
            children: truncate(card.title, 40),
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              fontSize: 18,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#52525b',
            },
            children: options.siteLabel ?? '',
          },
        },
      ],
    },
  };
};
