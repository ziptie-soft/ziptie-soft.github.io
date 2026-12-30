import { legalDetails } from '#lib/server/legal-details.js';
import { bytesToPng } from '#lib/server/png.js';

export const prerender = true;

/**
 * The personal legal-notice fields as PNG pixels (JSON, UTF-8). Pages carry
 * only `{field}` templates; static/reveal.js fetches this image, decodes it
 * and fills them in.
 */
export function GET(): Response {
  const json = JSON.stringify(legalDetails());
  return new Response(bytesToPng(new TextEncoder().encode(json)), {
    headers: { 'content-type': 'image/png' },
  });
}
