import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, SANS, colors, displayRoute, truncate } from './shared.js';

/** Large centered title with a domain footer. */
export const minimal: OgTemplate = (card, options) => {
  const c = colors(options.mode);

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '84px 96px',
        boxSizing: 'border-box',
        backgroundColor: c.bg,
        color: c.ink,
        fontFamily: SANS,
      },
      children: [
        {
          type: 'div',
          props: {
            style: { display: 'flex', fontSize: 20, letterSpacing: 4, color: c.muted },
            children: displayRoute(card.route).toUpperCase(),
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28,
              maxWidth: 960,
              overflow: 'hidden',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontSize: 82,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: -2.5,
                    textAlign: 'center',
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
                          fontSize: 28,
                          lineHeight: 1.5,
                          color: c.muted,
                          textAlign: 'center',
                          maxWidth: 820,
                        },
                        children: truncate(card.description, 90),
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
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
              width: '100%',
            },
            children: [
              { type: 'div', props: { style: { display: 'flex', width: 64, height: 2, backgroundColor: c.line }, children: '' } },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', fontSize: 22, color: c.muted, letterSpacing: 1 },
                  children: options.siteLabel ?? '',
                },
              },
            ],
          },
        },
      ],
    },
  };
};
