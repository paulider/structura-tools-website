/* Structura Home localization — English remains the source and default.
 * Stable data-i18n keys instead of fragile English text-node replacement.
 * No browser-language detection, geolocation, cookies or forced locale.
 */
(() => {
  'use strict';
  const ORDER = ['en','ca','es','it','fr','de','pt'];
  const params = new URLSearchParams(location.search);
  const requested = (params.get('lang') || 'en').toLowerCase();
  const lang = ORDER.includes(requested) ? requested : 'en';
  const dict = lang === 'en' ? null : (window.StructuraHomeLocales || {})[lang] || {};
  const selector = document.getElementById('site-language');
  const contentNodes = document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-content],[data-i18n-aria-label],[data-i18n-alt]');
  const required = new Set();
  contentNodes.forEach(node => {
    for(const attr of ['data-i18n','data-i18n-html','data-i18n-content','data-i18n-aria-label','data-i18n-alt']){
      if(node.hasAttribute(attr))required.add(node.getAttribute(attr));
    }
  });
  const missing = (dict ? [...required].filter(k => !(Object.prototype.hasOwnProperty.call(dict,k))) : []);
  if(missing.length) console.warn('[Structura Home] Missing translations for '+lang+': '+missing.join(', '));

  document.documentElement.lang = lang;
  if(selector) selector.value = lang;
  function apply(node,attr,fn){
    const key=node.getAttribute(attr);
    if(!key || !dict || typeof dict[key]!=='string')return;
    fn(dict[key]);
  }
  contentNodes.forEach(node => {
    apply(node,'data-i18n',s => {node.textContent=s;});
    apply(node,'data-i18n-html',s => {node.innerHTML=s;});
    apply(node,'data-i18n-content',s => {node.setAttribute('content',s);});
    apply(node,'data-i18n-aria-label',s => {node.setAttribute('aria-label',s);});
    apply(node,'data-i18n-alt',s => {node.setAttribute('alt',s);});
  });

  // Canonicals are locale-specific, deliberately exclude ad-tracking parameters.
  const canonical = new URL('/',location.origin);
  if(lang!=='en') canonical.searchParams.set('lang',lang);
  const canonicalTag = document.getElementById('canonical-link');
  if(canonicalTag) canonicalTag.href=canonical.href;
  const ogUrl=document.getElementById('og-url');
  if(ogUrl) ogUrl.setAttribute('content',canonical.href);
  const ogTitle=document.getElementById('og-title');
  if(ogTitle) ogTitle.setAttribute('content',document.title);
  const ogDescription=document.getElementById('og-description');
  const description=document.querySelector('meta[name="description"]');
  if(ogDescription && description) ogDescription.setAttribute('content',description.getAttribute('content'));

  // Preserve the selected locale across navigation to the pre-existing product pages.
  // Never rewrite external links (YouTube, Gumroad), fragment jumps or mailto: links.
  document.querySelectorAll('a[href]').forEach(a => {
    const raw=a.getAttribute('href');
    if(!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:'))return;
    try {
      const url=new URL(raw,location.href);
      if(url.origin!==location.origin)return;
      if(lang==='en')url.searchParams.delete('lang');
      else url.searchParams.set('lang',lang);
      a.setAttribute('href',url.pathname+url.search+url.hash);
    } catch(e) { /* unparseable links are left untouched */ }
  });

  // Language choice is explicit. English always loads for the root URL.
  selector?.addEventListener('change',() => {
    const code=selector.value;
    if(!ORDER.includes(code))return;
    const url=new URL(location.href);
    if(code==='en')url.searchParams.delete('lang');
    else url.searchParams.set('lang',code);
    location.assign(url.pathname+url.search+url.hash);
  });

  // Safe, read-only QA surface for browser test automation.
  window.StructuraHomeI18nStatus = Object.freeze({
    language:lang,
    defaultLanguage:'en',
    languages:ORDER.slice(),
    requiredCount:required.size,
    missing:missing.slice()
  });
})();