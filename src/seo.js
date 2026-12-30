// Search and social metadata, written into the HTML at build time.
import { CONTENT } from './content.js';
import { INSTAGRAM } from './config.js';

export const SITE = 'https://beautyhairportugal.fyi';
export const PATHS = { pt: '/', en: '/en/' };
const LOCALES = { pt: 'pt_PT', en: 'en_GB' };
export const HTML_LANG = { pt: 'pt-PT', en: 'en' };

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function structuredData(lang) {
  const t = CONTENT[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': `${SITE}/#business`,
    name: 'BeautyHairPortugal',
    description: t.description,
    url: SITE + PATHS[lang],
    image: `${SITE}/fotos/partilha.jpg`,
    areaServed: ['Lisboa', 'Mafra', 'Setúbal'].map((name) => ({ '@type': 'City', name })),
    sameAs: [`https://instagram.com/${INSTAGRAM}`],
    priceRange: '€60–€215',
    makesOffer: [...t.services.packs, t.services.guests].map((pack) => ({
      '@type': 'Offer',
      price: pack.price.replace(/\D/g, ''),
      priceCurrency: 'EUR',
      itemOffered: { '@type': 'Service', name: pack.name, description: pack.features.join('. ') },
    })),
  };
}

export function head(lang) {
  const t = CONTENT[lang];
  const url = SITE + PATHS[lang];
  const image = `${SITE}/fotos/partilha.jpg`;
  return [
    `<title>${escape(t.title)}</title>`,
    `<meta name="description" content="${escape(t.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="pt-PT" href="${SITE + PATHS.pt}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE + PATHS.en}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE + PATHS.pt}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="BeautyHairPortugal" />`,
    `<meta property="og:locale" content="${LOCALES[lang]}" />`,
    `<meta property="og:title" content="${escape(t.title)}" />`,
    `<meta property="og:description" content="${escape(t.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(lang)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
