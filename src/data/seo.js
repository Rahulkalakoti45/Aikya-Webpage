// Search-engine data for every page: title, description, canonical address
// and structured data (JSON-LD) that tells Google this is a local business.
// Used in the browser (RouteMeta) and at build time (scripts/prerender.mjs).
import { business, categories, faqs, services } from './site.js'

export const SITE_URL = 'https://sriaikyadigitalprintinghub.com'
const SITE = business.name
const OG_IMAGE = `${SITE_URL}/images/hero.jpg`

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: SITE,
  alternateName: ['Aikya Digital', 'Aikya Digital Printing Hub', 'Aikya Digital Flex Printing'],
  description:
    'Digital printing and signage shop in Hanamkonda: flex banners, LED sign boards, UV printing, laser and CNC cutting, T-shirt printing, stickers, photo frames and gifts.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.jpg`,
  image: OG_IMAGE,
  telephone: '+91-99513-99995',
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Beside Union Bank, Near Old Boring Office, Naimnagar',
    addressLocality: 'Hanamkonda',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: business.areas.map((name) => ({ '@type': 'City', name })),
  hasMap: business.mapsLink,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '21:00',
    },
  ],
  makesOffer: services.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/${s.slug}` },
  })),
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE,
  alternateName: 'Aikya Digital',
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#business` },
}

const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
})

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

// Every address that gets its own pre-rendered page and sitemap entry.
export const routes = ['/', '/about', '/catalog', ...services.map((s) => `/${s.slug}`)]

export function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'

  if (path === '/') {
    return {
      title: `${SITE} – Flex & LED Boards, Hanamkonda`,
      description:
        'Digital printing in Hanamkonda & Warangal: flex banners, LED sign boards, UV, laser & CNC cutting, T-shirts and gifts. Urgent prints in 24 hrs. 99513 99995',
      path,
      jsonLd: [localBusiness, website, faqSchema],
    }
  }
  if (path === '/about') {
    return {
      title: `About ${SITE}, Hanamkonda`,
      description:
        "Hanamkonda's one-stop shop for outdoor and indoor digital printing, sign boards and LED boards, serving Warangal and Kazipet. Meet Sri Aikya Digital Printing Hub.",
      path,
      jsonLd: [localBusiness, breadcrumbs([['Home', '/'], ['About us', '/about']])],
    }
  }
  if (path === '/catalog') {
    return {
      title: 'Printing & Signage Services in Hanamkonda | Aikya Digital',
      description:
        'Flex, UV, canvas, T-shirt & DTF printing, LED and glow boards, channel letters, radium, laser & CNC cutting, stickers, frames and gifts in Hanamkonda.',
      path,
      jsonLd: [localBusiness, breadcrumbs([['Home', '/'], ['Services', '/catalog']])],
    }
  }

  const service = services.find((s) => `/${s.slug}` === path)
  if (service) {
    const category = categories.find((c) => c.id === service.category)
    return {
      title: `${service.seoTitle} | Aikya Digital`,
      description: clip(`${service.details} Call 99513 99995.`),
      path,
      image: `${SITE_URL}${service.image}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: service.title,
          category: category.label,
          description: service.details,
          image: `${SITE_URL}${service.image}`,
          url: `${SITE_URL}${path}`,
          provider: { '@id': `${SITE_URL}/#business` },
          areaServed: business.areas.map((name) => ({ '@type': 'City', name })),
        },
        localBusiness,
        breadcrumbs([['Home', '/'], ['Services', '/catalog'], [service.title, path]]),
      ],
    }
  }

  return {
    title: `Page not found | ${SITE}`,
    description: 'This page does not exist. See all printing and signage services from Sri Aikya Digital Printing Hub, Hanamkonda.',
    path,
    noindex: true,
    jsonLd: [],
  }
}

function clip(text, max = 158) {
  if (text.length <= max) return text
  return text.slice(0, max).replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '…'
}

// The <head> tags for a page, as an HTML string (used at build time).
export function headTags(meta) {
  const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const image = meta.image || OG_IMAGE
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="geo.region" content="IN-TG" />`,
    `<meta name="geo.placename" content="Hanamkonda" />`,
    ...meta.jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ]
    .map((tag, i) => (i === 0 ? tag : tag.replace(/^<(\w+)/, '<$1 data-seo')))
    .join('\n    ')
}
