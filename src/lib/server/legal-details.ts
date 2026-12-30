/**
 * Personal fields of the business in `legalEntity` (#lib/data/site.js).
 * Server-only, so they stay out of every client chunk; the only consumer is
 * the build-time PNG in src/routes/entity.png, which pages decode in the
 * browser (static/reveal.js).
 *
 * Stored reversed (by code point) so the plain values are not greppable in the
 * repository. To edit, reverse the new value: `[...'value'].reverse().join('')`.
 * When setting `eDelivery`, also set `legalEntity.hasEDelivery`.
 */
import { reverse } from '#lib/reveal.js';

const reversed = {
  owner: 'voneruK rdnaskelO',
  street: '32/6 yhcuaZ ajezrdnA .lu',
  postalCode: '432-13',
  city: 'wókarK',
  nip: '9500052776',
  vatEu: '9500052776LP',
  /** e-Doręczenia address (AE:PL-…); shown when set. */
  eDelivery: undefined as string | undefined,
};

export type DetailKey = keyof typeof reversed;

/** Plain values, keyed by the `{field}` placeholders in page templates. */
export const legalDetails = (): Partial<Record<DetailKey, string>> =>
  Object.fromEntries(
    Object.entries(reversed).flatMap(([k, v]) =>
      v === undefined ? [] : [[k, reverse(v)]],
    ),
  );
