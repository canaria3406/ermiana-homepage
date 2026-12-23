/* ermiana page script. Theme, language menu, translations and [data-reveal] come from canaria.js. */
const platformDirectory = document.querySelector('.platform-directory');
const platformCount = document.querySelector('[data-platform-count]');

/* ---------- i18n ---------- */
// zh-Hant copy lives in the HTML; src/i18n.js holds the other languages.
function updatePlatformCount() {
    if (!platformDirectory || !platformCount || !window.Canaria) return;
    const format = window.Canaria.i18n.t('platCount');
    if (typeof format === 'function') platformCount.textContent = format(platformDirectory.childElementCount);
}

document.addEventListener('canaria:langchange', updatePlatformCount);
if (window.Canaria) {
    window.Canaria.i18n.define(window.ERMIANA_I18N || {}, { defaultLang: 'zh-Hant' });
    updatePlatformCount();
}

/* ---------- Legal links ---------- */
// The documents exist in Traditional Chinese (the default href) and English.
const legalLinks = Array.from(document.querySelectorAll('[data-href-en]'), (link) => ({ link, zh: link.href, en: link.dataset.hrefEn }));

function updateLegalLinks() {
    const isChinese = document.documentElement.lang.startsWith('zh');
    legalLinks.forEach(({ link, zh, en }) => { link.href = isChinese ? zh : en; });
}

document.addEventListener('canaria:langchange', updateLegalLinks);
updateLegalLinks();

/* ---------- Mobile header invite button ---------- */
// Shown only while neither the hero nor the footer invite button is on screen.
const siteHeader = document.querySelector('.site-header');
const pageInvites = document.querySelectorAll('.hero .button-primary, .footer-action-primary');
if (siteHeader && 'IntersectionObserver' in window) {
    const visibleInvites = new Set();
    const inviteObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) visibleInvites.add(entry.target);
            else visibleInvites.delete(entry.target);
        });
        siteHeader.classList.toggle('show-cta', visibleInvites.size === 0);
    }, { rootMargin: '-74px 0px 0px' });
    pageInvites.forEach((invite) => inviteObserver.observe(invite));
}

/* ---------- Preview image fallback ---------- */
// The artwork is hotlinked, so show a neutral placeholder if it stops loading.
const embedMedia = document.querySelector('img.embed-media');
if (embedMedia) {
    const showFallback = () => {
        const fallback = document.createElement('div');
        fallback.className = 'embed-media embed-media-fallback';
        fallback.innerHTML = '<i class="fa-regular fa-image" aria-hidden="true"></i>';
        embedMedia.replaceWith(fallback);
    };
    if (embedMedia.complete && embedMedia.naturalWidth === 0) showFallback();
    else embedMedia.addEventListener('error', showFallback, { once: true });
}
