import type { OgTemplate } from '../types.js';
import { CARD_HEIGHT, CARD_WIDTH, MONO, SANS, displayRoute, tags, truncate } from './shared.js';

/**
 * Newspaper-quiet card: warm paper, a ruled masthead and one marker-highlighted
 * line. The highlighted words come from `cards[route].highlight`.
 */
export const headline: OgTemplate = (card, options) => {
  const highlight = card.highlight ?? tags(card, 1)[0] ?? 'fresh';

  return {
    type: 'div',
    props: {
      style: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '62px 76px',
        boxSizing: 'border-box',
        backgroundColor: '#faf7f2',
        color: '#14110d',
        fontFamily: SANS,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 20,
              borderBottom: '2px solid #14110d',
              fontFamily: MONO,
              fontSize: 21,
              letterSpacing: 4,
              textTransform: 'uppercase',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex' },
                  children: options.siteLabel ?? 'headline',
                },
              },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', color: '#78716c' },
                  children: displayRoute(card.route),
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
              alignItems: 'flex-start',
              gap: 8,
              maxWidth: 1040,
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    fontSize: 94,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: -4,
                  },
                  children: truncate(card.title, 38),
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    padding: '0px 18px',
                    borderRadius: 14,
                    backgroundColor: '#fde047',
                    fontSize: 88,
                    fontWeight: 700,
                    lineHeight: 1.1,
                    letterSpacing: -3.5,
                  },
                  children: truncate(highlight, 16),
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
              fontFamily: MONO,
              fontSize: 21,
              color: '#57534e',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'center', gap: 12, color: '#14110d' },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', fontWeight: 700 },
                        children: truncate(card.cta ?? 'Keep reading', 24),
                      },
                    },
                    { type: 'div', props: { style: { display: 'flex' }, children: '->' } },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', gap: 18 },
                  children: (card.date ? [card.date] : tags(card, 2)).map((item) => ({
                    type: 'div',
                    props: { style: { display: 'flex' }, children: item },
                  })),
                },
              },
            ],
          },
        },
      ],
    },
  };
};
