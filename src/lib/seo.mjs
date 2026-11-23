import site from '../data/site.mjs';

/** Root-relative paths. Every one ends in "/". */
export const P = {
  service: (s) => `/${s.slug}/`,
  area: (a) => `/${site.areaPrefix}-${a.slug}/`,
  guide: (g) => `/guides/${g.slug}/`,
  cost: `/${site.costSlug}/`,
};

/** Absolute URL for a root-relative path. */
export const abs = (path) => `${site.url}${path}`;

/** Title <= 60 chars: add the brand only when it fits. */
export function fitTitle(main) {
  const withBrand = `${main} | ${site.brand}`;
  if (withBrand.length <= 60) return withBrand;
  if (main.length <= 60) return main;
  return main.slice(0, 57).trimEnd() + '...';
}

/** Meta description <= 155 chars, cut on a word boundary. */
export function fitMeta(text) {
  if (text.length <= 155) return text;
  const cut = text.slice(0, 152);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '...';
}

/** True while GA4 still holds its placeholder, so the tag is not rendered. */
export const gaLive = () => site.ga4Id && site.ga4Id !== 'G-XXXXXXXXXX';

export const faqNode = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
