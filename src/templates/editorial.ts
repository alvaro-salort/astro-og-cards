import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, SANS, colors, footer, tags, truncate } from './shared.js';

/** Bold editorial layout: full-height accent bar, kicker, large title, rule footer. */
export const editorial: OgTemplate = (card, options) => {
  const c = colors(options.mode);
  const list = tags(card, 3);

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        backgroundColor: c.bg,
        boxSizing: 'border-box',
        color: c.ink,
        fontFamily: SANS,
      },
      children: [
        {
          type: 'div',
          props: {
            style: { display: 'flex', width: 16, height: '100%', backgroundColor: c.ink },
            children: '',
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
              padding: '64px 72px',
              boxSizing: 'border-box',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 20,
                    letterSpacing: 5,
                    color: c.muted,
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', textTransform: 'uppercase' },
                        children: list[0] ?? 'note',
                      },
                    },
                    { type: 'div', props: { style: { display: 'flex' }, children: card.date ?? '' } },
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
                    maxWidth: 980,
                    overflow: 'hidden',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          fontSize: 68,
                          fontWeight: 700,
                          lineHeight: 1.05,
                          letterSpacing: -2,
                        },
                        children: truncate(card.title, 70),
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
                                lineHeight: 1.5,
                                color: c.muted,
                                maxWidth: 900,
                              },
                              children: truncate(card.description, 130),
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
                    paddingTop: 22,
                    borderTop: `1px solid ${c.line}`,
                  },
                  children: [footer(card, { color: c.muted, siteLabel: options.siteLabel })],
                },
              },
            ],
          },
        },
      ],
    },
  };
};
