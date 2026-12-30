/** Language-neutral identity and facts. Translatable copy lives in `#lib/i18n`. */

export const SITE_URL = __SITE_URL__;

/**
 * Contact e-mail, kept out of every crawlable file: the HTML carries only the
 * reversed parts and static/reveal.js assembles the address in the
 * browser. Never interpolate the full address into markup, JSON-LD, llms.txt
 * or Markdown.
 */
export const contactEmail = {
  user: 'hello',
  domain: 'ziptie.software',
} as const;

export const company = {
  name: 'ZipTie Soft',
  /** Year the founder started building software professionally. */
  careerStart: 2012,
  /** Year the studio itself was founded. */
  foundingYear: 2026,
  github: 'https://github.com/ziptie-soft',
  founder: {
    name: 'Alex',
    github: 'https://github.com/SkeLLLa',
    npm: 'https://www.npmjs.com/~m03geek',
  },
} as const;

/**
 * Business behind the site, as registered in Poland (CEIDG sole
 * proprietorship; confirmed in VIES). Shown on the legal notice and as the
 * data controller in the privacy notice. The personal fields live in
 * #lib/server/legal-details.ts, which only the build-time PNG imports.
 */
export const legalEntity = {
  address: { country: 'PL' },
  /** Whether the notice lists an e-Doręczenia address (set in legal-details.ts). */
  hasEDelivery: false,
  /** Date the legal and privacy texts were last revised (ISO). */
  revised: '2026-12-29',
} as const;

/** Website content license. Code is MIT (see LICENSE); logos are excluded. */
export const contentLicense = {
  name: 'CC BY 4.0',
  url: 'https://creativecommons.org/licenses/by/4.0/',
} as const;

export const SINCE = company.careerStart;
export const YEARS = new Date().getFullYear() - SINCE;

/** Logo files in static/clients/<slug>.svg (monochrome, rendered as a CSS mask). */
type ClientSlug =
  | 'wix'
  | 'corva'
  | 'parimatch'
  | 'veritone'
  | 'ncube'
  | 'innovecs'
  | 'kyoraku';

export interface Client {
  name: string;
  slug: ClientSlug;
  url: string;
  /** Logo aspect ratio (width / height) from the SVG viewBox. */
  ratio: number;
}

/** Companies the founder has delivered software for, shown as a logo carousel. */
export const clients: readonly Client[] = [
  { name: 'Wix', slug: 'wix', url: 'https://www.wix.com/', ratio: 2.583 },
  { name: 'Corva', slug: 'corva', url: 'https://www.corva.ai/', ratio: 6.093 },
  {
    name: 'Parimatch',
    slug: 'parimatch',
    url: 'https://global.parimatch.com/en/',
    ratio: 2.971,
  },
  {
    name: 'Veritone',
    slug: 'veritone',
    url: 'https://www.veritone.com/',
    ratio: 5.286,
  },
  { name: 'nCube', slug: 'ncube', url: 'https://ncube.com/', ratio: 3.613 },
  {
    name: 'Innovecs',
    slug: 'innovecs',
    url: 'https://innovecs.com/',
    ratio: 5.931,
  },
  {
    name: 'Kyoraku',
    slug: 'kyoraku',
    url: 'https://www.krk.co.jp/en',
    ratio: 9.876,
  },
];
