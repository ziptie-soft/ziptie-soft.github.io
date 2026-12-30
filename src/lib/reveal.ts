/**
 * Strings kept out of crawlable files are stored reversed (by code point):
 * the e-mail parts in HTML (restored by static/reveal.js) and the legal
 * details in source (decoded for the PNG in src/routes/entity.png).
 */
export const reverse = (v: string): string => [...v].toReversed().join('');
