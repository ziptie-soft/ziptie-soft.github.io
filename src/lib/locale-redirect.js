// Sends visitors who arrive on an English page from outside the site to the
// same page in their browser's preferred language, when the site has it.
// No cookies or storage: navigation inside the site (including the language
// switcher) carries a same-origin referrer and is never redirected.
(() => {
  const script = document.currentScript;
  if (!script) return;
  const home = script.dataset['home'] || '/';
  const supported = (script.dataset['locales'] || '').split(',');
  try {
    if (
      document.referrer &&
      new URL(document.referrer).origin === location.origin
    ) {
      return;
    }
  } catch {
    // Unparseable referrer: treat as external.
  }
  if (!location.pathname.startsWith(home)) return;
  const wanted = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const tag of wanted) {
    const lang = String(tag).toLowerCase().split('-')[0] ?? '';
    if (lang === 'en') return;
    if (supported.includes(lang)) {
      location.replace(
        `${home}${lang}/${location.pathname.slice(home.length)}${location.search}${location.hash}`,
      );
      return;
    }
  }
})();
