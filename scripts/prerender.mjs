// Builds a real HTML file for every page so Google (and WhatsApp/Facebook
// link previews) see the full content without running JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const server = await import(pathToFileURL(path.join(root, 'dist-server/entry-server.js')).href)
const { render, getMeta, headTags, routes, SITE_URL } = server

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing the <!--seo-head--> marker or the empty root div')
}

function page(url) {
  return template
    .replace('<!--seo-head-->', headTags(getMeta(url)))
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`)
}

for (const url of routes) {
  // "/flex" -> dist/flex.html, which Netlify serves at /flex
  const file = url === '/' ? 'index.html' : `${url.slice(1)}.html`
  fs.writeFileSync(path.join(dist, file), page(url))
}
// Netlify serves dist/404.html, with a real 404 status, for unknown addresses.
fs.writeFileSync(path.join(dist, '404.html'), page('/404'))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : u === '/catalog' ? '0.9' : '0.8'}</priority></url>`)
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true })
console.log(`Pre-rendered ${routes.length} pages + 404, sitemap.xml and robots.txt`)
