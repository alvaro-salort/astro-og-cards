/** Built-in card layouts. */
export type OgTheme =
  | 'terminal'
  | 'editorial'
  | 'minimal'
  | 'spotlight'
  | 'glyph'
  | 'cta'
  | 'device'
  | 'headline'
  | 'blueprint'
  | 'bento'
  | 'swiss'
  | 'aurora';

/** Colour scheme shared by every theme. */
export type OgMode = 'light' | 'dark';

/** Metadata used to render a single card. */
export interface OgCard {
  /** Route of the page, e.g. `/blog/my-post/`. */
  route: string;
  title: string;
  description?: string;
  tags?: string[];
  /** Optional ISO date, shown by the `editorial` theme. */
  date?: string;
  /** Button text for the `cta`, `device` and `headline` themes. */
  cta?: string;
  /** Highlighted words for the `headline` theme. */
  highlight?: string;
}

export interface AstroOgCardsOptions {
  /** @default 'minimal' */
  theme?: OgTheme;
  /** @default 'light' */
  mode?: OgMode;
  /** Shown in the corner of the card, e.g. `'my-domain.dev'`. */
  siteLabel?: string;
  /** Route globs to include. @default ['/**'] */
  include?: string[];
  /** Route globs to skip. @default ['/404', '/404/**'] */
  exclude?: string[];
  /**
   * Explicit metadata per route, merged over what is read from the built HTML.
   * Keyed by route with or without trailing slash: `{ '/blog/hello': { title: 'Hello' } }`.
   * Pages can also override `<title>` / description through their own
   * `og:title` / `og:description` meta tags.
   */
  cards?: Record<string, Partial<Omit<OgCard, 'route'>>>;
}

/** Options with defaults applied, as templates and the renderer receive them. */
export interface ResolvedOptions {
  theme: OgTheme;
  mode: OgMode;
  siteLabel?: string;
  include: string[];
  exclude: string[];
  cards: Map<string, Partial<Omit<OgCard, 'route'>>>;
}

/** Minimal JSX-like node accepted by Satori. */
export interface OgNode {
  type: string;
  props: {
    style?: Record<string, string | number | undefined>;
    children?: OgNode | OgNode[] | string | number;
    [key: string]: unknown;
  };
}

export type OgTemplate = (card: OgCard, options: ResolvedOptions) => OgNode;
