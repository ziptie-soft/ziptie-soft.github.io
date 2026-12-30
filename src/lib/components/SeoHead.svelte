<script lang="ts">
  import { asset, resolve } from '$app/paths';
  import { SITE_URL, company, contentLicense } from '#lib/data/site.js';
  import {
    defaultLocale,
    localeInfo,
    locales,
    prefixedLocales,
    type Locale,
  } from '#lib/i18n/locales.js';
  import redirectJs from '#lib/locale-redirect.js?raw';
  import { serializeJsonLd } from '#lib/seo.js';
  import { absUrl, href } from '#lib/urls.js';

  let {
    locale,
    title,
    description,
    rest = '',
    ogType = 'website',
    noindex = false,
    jsonLd,
  }: {
    locale: Locale;
    title: string;
    description: string;
    /** Path below the locale root, e.g. `work/memoru/`; same for every locale. */
    rest?: string;
    ogType?: string;
    /** Keep the page out of search results (legal pages carrying personal data). */
    noindex?: boolean;
    jsonLd: unknown;
  } = $props();

  const canonical = $derived(absUrl(locale, rest));
  const ogImage = `${SITE_URL}og-image.png`;
  /**
   * Browser-language redirect, only on default-locale pages. Inlined so it
   * runs before first paint without a render-blocking request; its CSP hash is
   * added in vite.config.ts from the same file.
   */
  const redirect = $derived(
    locale === defaultLocale
      ? `<script data-home="${href(defaultLocale)}" data-locales="${prefixedLocales.join(',')}">${redirectJs}${['</', 'script>'].join('')}`
      : '',
  );
  /** Assembles the obfuscated e-mail and the PNG-encoded legal details (static/reveal.js). */
  const reveal = `<script src="${asset('reveal.js')}" data-details="${resolve('/entity.png')}" defer>${['</', 'script>'].join('')}`;
  const script = $derived(
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</` +
      'script>',
  );
</script>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static same-origin script tag built at prerender -->
  {@html redirect}
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static same-origin script tag -->
  {@html reveal}
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  {#each locales as l (l)}
    <link rel="alternate" hreflang={l} href={absUrl(l, rest)} />
  {/each}
  <link
    rel="alternate"
    hreflang="x-default"
    href={absUrl(defaultLocale, rest)}
  />
  <meta
    name="robots"
    content={
      noindex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1'
    }
  />
  <meta name="author" content={company.name} />
  <link rel="license" href={contentLicense.url} />
  <link
    rel="alternate"
    type="text/markdown"
    href="{absUrl(locale, rest)}index.md"
  />
  <link
    rel="api-catalog"
    type="application/linkset+json"
    href={resolve('/.well-known/api-catalog')}
  />
  <link
    rel="alternate"
    type="text/plain"
    title="LLM summary"
    href={resolve('/llms.txt')}
  />

  <meta property="og:type" content={ogType} />
  <meta property="og:site_name" content={company.name} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={company.name} />
  <meta property="og:locale" content={localeInfo[locale].ogLocale} />
  {#each locales.filter((l) => l !== locale) as l (l)}
    <meta property="og:locale:alternate" content={localeInfo[l].ogLocale} />
  {/each}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />

  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON-LD built at prerender -->
  {@html script}
</svelte:head>
