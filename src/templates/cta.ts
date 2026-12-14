import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, MONO, SANS, displayRoute, tags, truncate } from './shared.js';

/**
 * Action card: deep navy field, two off-canvas rings for depth and one high
 * contrast pill. The CTA text comes from `cards[route].cta` when provided.
 */
export const cta: OgTemplate = (card, options) => {
  const list = tags(card, 2);
  const action = truncate(card.cta ?? 'Read the story', 22);

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0b1020',
        color: '#f8fafc',
        fontFamily: SANS,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              right: -180,
              bottom: -260,
              display: 'flex',
              width: 640,
              height: 640,
              borderRadius: 320,
              border: '2px solid rgba(255,255,255,0.10)',
            },
            children: '',
          },
        },
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              right: 40,
              top: -160,
              display: 'flex',
              width: 420,
              height: 420,
              borderRadius: 210,
              border: '2px solid rgba(217,249,157,0.18)',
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
              fontFamily: MONO,
              fontSize: 21,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#94a3b8',
            },
            children: [
              {
                type: 'div',
                props: { style: { display: 'flex' }, children: options.siteLabel ?? 'launch' },
              },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', gap: 16 },
                  children: (list.length ? list : ['new']).map((tag) => ({
                    type: 'div',
                    props: { style: { display: 'flex' }, children: tag },
                  })),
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
              flexDirection: 'column',
              gap: 26,
              maxWidth: 880,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontSize: 82,
                    fontWeight: 700,
                    lineHeight: 1.02,
                    letterSpacing: -3,
                  },
                  children: truncate(card.title, 44),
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
                          color: '#a5b4fc',
                        },
                        children: truncate(card.description, 92),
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
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '20px 36px',
                    borderRadius: 999,
                    backgroundColor: '#d9f99d',
                    color: '#0b1020',
                    fontSize: 28,
                    fontWeight: 700,
                  },
                  children: [
                    { type: 'div', props: { style: { display: 'flex' }, children: action } },
                    { type: 'div', props: { style: { display: 'flex' }, children: '->' } },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', fontFamily: MONO, fontSize: 20, color: '#64748b' },
                  children: displayRoute(card.route),
                },
              },
            ],
          },
        },
      ],
    },
  };
};
