import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMeta, headTags } from '../data/seo'

// Keeps the <head> (title, description, canonical, Google data) in step with
// the page when visitors move around the site without a full reload.
// The first page load already has the right tags from pre-rendering.
export default function RouteMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = getMeta(pathname)
    document.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    document.querySelector('title')?.remove()
    const tpl = document.createElement('template')
    tpl.innerHTML = headTags(meta)
    ;[...tpl.content.children].forEach((el) => {
      if (el.tagName === 'SCRIPT') {
        // Scripts made via innerHTML are inert; rebuild so the JSON is kept.
        const s = document.createElement('script')
        s.type = el.type
        s.textContent = el.textContent
        el = s
      }
      el.setAttribute('data-seo', '')
      document.head.appendChild(el)
    })
  }, [pathname])
  return null
}
