/* eslint-disable react/only-export-components -- build-time entry, never hot-reloaded */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { getMeta, headTags, routes, SITE_URL } from './data/seo'

// Renders one page to HTML at build time (see scripts/prerender.mjs).
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
