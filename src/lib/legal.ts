/** Shared data for the legal notice and privacy pages (HTML, Markdown and JSON-LD). */
import { legalEntity } from '#lib/data/site.js';
import { t, tLegal } from '#lib/i18n/index.js';
import type { Locale } from '#lib/i18n/locales.js';
import type { DetailKey } from '#lib/server/legal-details.js';
import { absUrl } from '#lib/urls.js';

export const legalPages = ['legal', 'privacy'] as const;
export type LegalPage = (typeof legalPages)[number];

export const legalRest = (page: LegalPage): `${LegalPage}/` => `${page}/`;

export const legalTitle = (locale: Locale, page: LegalPage): string =>
  page === 'legal' ? tLegal(locale).notice.title : tLegal(locale).privacy.title;

export const legalDescription = (locale: Locale, page: LegalPage): string =>
  page === 'legal'
    ? tLegal(locale).notice.description
    : tLegal(locale).privacy.description;

/** Placeholder for a personal field (#lib/server/legal-details.js), filled by static/reveal.js. */
const field = (key: DetailKey): string => `{${key}}`;

/**
 * Postal address on one line as a reveal template, with the country name in
 * the page language.
 */
export function postalAddress(locale: Locale): string {
  const code = legalEntity.address.country;
  const country = new Intl.DisplayNames([locale], { type: 'region' }).of(code);
  return `${field('street')}, ${field('postalCode')} ${field('city')}, ${country ?? code}`;
}

export const ownerTemplate = field('owner');

export interface EntityRow {
  label: string;
  value: string;
  /**
   * Personal data: kept out of crawlable output. `value` is then a reveal
   * template that static/reveal.js fills from the PNG; Markdown, JSON-LD and
   * llms.txt omit it.
   */
  private: boolean;
}

/** Identification rows of the legal notice; contact details are rendered separately. */
export function entityRows(locale: Locale): readonly EntityRow[] {
  const l = tLegal(locale).notice;
  return [
    { label: l.labels.provider, value: ownerTemplate, private: true },
    { label: l.labels.form, value: l.formValue, private: false },
    { label: l.labels.address, value: postalAddress(locale), private: true },
    { label: l.labels.nip, value: field('nip'), private: true },
    { label: l.labels.vatEu, value: field('vatEu'), private: true },
    ...(legalEntity.hasEDelivery
      ? [
          {
            label: l.labels.eDelivery,
            value: field('eDelivery'),
            private: true,
          },
        ]
      : []),
  ];
}

export const formatRevised = (locale: Locale): string =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(legalEntity.revised));

export function legalBreadcrumbs(
  locale: Locale,
  page: LegalPage,
): { name: string; url: string }[] {
  return [
    { name: t(locale).ui.home, url: absUrl(locale) },
    { name: legalTitle(locale, page), url: absUrl(locale, legalRest(page)) },
  ];
}
