import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { routes, base, redirects, page } from './catalog'
import './styles.css'
import './discover.css'
import './temple/studio.css'
import './labs/lessons.css'
import './illustrations/diagram.css'
import './labs/foliage/foliage.css'
import './agents.css'
import './header.css'
import './offline.css'
import './learn.css'
import './learn/workshop.css'
import './practice/practice.css'
import './evolution/evolution.css'
const root = document.getElementById('root')!
const pathname = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
const path = redirects[pathname] ?? pathname
const { item } = page(path)
const lessons = document.getElementById('lessons')
if (item && lessons?.textContent) item.chapters = JSON.parse(lessons.textContent)[item.id] ?? []
const app = <App path={path} />
if (root.hasChildNodes() && routes.includes(pathname)) hydrateRoot(root, app)
else createRoot(root).render(app)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    const sw = navigator.serviceWorker
    const first = !sw.controller
    try {
      await sw.register(base + '/sw.js')
      if (first) {
        const { active } = await sw.ready
        const paths = Array.from(document.images)
          .filter((image) => image.complete && image.naturalWidth && image.currentSrc)
          .map((image) => new URL(image.currentSrc))
          .filter((url) => url.origin === location.origin && !url.search)
          .map((url) => url.pathname)
        active?.postMessage({ type: 'art-viewed', paths: [...new Set(paths)] })
      }
    } catch {
      // The page still works online if service workers are disabled.
    }
  })
}
