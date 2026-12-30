<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import EmailLink from '#lib/components/EmailLink.svelte';
  import Revealed from '#lib/components/Revealed.svelte';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import SiteFooter from '#lib/components/SiteFooter.svelte';
  import SiteHeader from '#lib/components/SiteHeader.svelte';
  import { company, legalEntity } from '#lib/data/site.js';
  import { t, tLegal } from '#lib/i18n/index.js';
  import type { Locale } from '#lib/i18n/locales.js';
  import {
    entityRows,
    formatRevised,
    legalDescription,
    legalRest,
    legalTitle,
    ownerTemplate,
    postalAddress,
    type LegalPage,
  } from '#lib/legal.js';
  import { legalJsonLd } from '#lib/seo.js';
  import { href } from '#lib/urls.js';

  let { locale, page }: { locale: Locale; page: LegalPage } = $props();

  const m = $derived(t(locale));
  const l = $derived(tLegal(locale));
  const rest = $derived(legalRest(page));
  const title = $derived(legalTitle(locale, page));
  const sections = $derived(
    page === 'legal' ? l.notice.sections : l.privacy.sections,
  );
  const crumbs = $derived([
    { name: m.ui.home, href: href(locale) },
    { name: title, href: href(locale, rest) },
  ]);
</script>

<SeoHead
  {locale}
  {rest}
  title="{title} · {company.name}"
  noindex
  description={legalDescription(locale, page)}
  jsonLd={legalJsonLd(locale, page)}
/>

<SiteHeader {locale} {rest} />

<main id="main" class="container legal">
  <Breadcrumbs label={m.ui.breadcrumbs} items={crumbs} />

  <header class="head">
    <h1>{title}</h1>
    <p class="revised mono">
      {l.revised}:
      <time datetime={legalEntity.revised}>{formatRevised(locale)}</time>
    </p>
  </header>

  {#if page === 'legal'}
    <dl class="details">
      {#each entityRows(locale) as row (row.label)}
        <div>
          <dt>{row.label}</dt>
          <dd>
            {#if row.private}
              <Revealed template={row.value} fallback={l.hidden} />
            {:else}
              {row.value}
            {/if}
          </dd>
        </div>
      {/each}
      <div>
        <dt>{l.notice.labels.contact}</dt>
        <dd class="contact">
          <EmailLink label={m.contact.email} />
          <a href={company.github} rel="noopener">{m.contact.org}</a>
        </dd>
      </div>
    </dl>
  {:else}
    <section aria-labelledby="controller-title">
      <h2 id="controller-title">{l.privacy.controllerTitle}</h2>
      <p>{l.privacy.controllerText}</p>
      <address>
        <Revealed template={ownerTemplate} fallback={l.hidden} />
        ({company.name})<br />
        <Revealed template={postalAddress(locale)} fallback={l.hidden} /><br />
        <EmailLink label={m.contact.email} /> ·
        <a href={href(locale, legalRest('legal'))}>{l.links.notice}</a>
      </address>
    </section>
  {/if}

  {#each sections as s (s.title)}
    <section>
      <h2>{s.title}</h2>
      {#each s.body as p (p)}
        <p>{p}</p>
      {/each}
    </section>
  {/each}
</main>

<SiteFooter {locale} />

<style>
  .legal {
    display: grid;
    gap: 2rem;
    max-width: 48rem;
    padding-block: 2rem clamp(4rem, 10vw, 6rem);
  }

  .head {
    display: grid;
    gap: 0.75rem;
  }

  h1 {
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    letter-spacing: -0.04em;
    line-height: 1.05;
  }

  h2 {
    font-size: 1.25rem;
    letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }

  section {
    display: grid;
    gap: 0.75rem;
  }

  p,
  address,
  dd {
    color: var(--ink-2);
  }

  address {
    font-style: normal;
    line-height: 1.7;
  }

  .revised {
    font-size: 0.8125rem;
    color: var(--muted);
  }

  .details {
    display: grid;
    gap: 1rem;
    padding: clamp(1.25rem, 3vw, 2rem);
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
  }

  .details div {
    display: grid;
    grid-template-columns: minmax(10rem, 14rem) 1fr;
    gap: 0.25rem 1.5rem;
  }

  dt {
    font-size: 0.875rem;
    color: var(--muted);
  }

  .contact {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
  }

  @media (width < 40rem) {
    .details div {
      grid-template-columns: 1fr;
    }
  }
</style>
