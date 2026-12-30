import './exercises/fields.css'
import './labs/audio/gate.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, screen } from './App'
import { routes, base, redirects, page, term } from './catalog'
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
import './exercises/Cut.css'
import './evolution/evolution.css'
const root = document.getElementById('root')!
const pathname = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
const path = redirects[pathname] ?? pathname
const current = page(path)
const { item, comparison } = current
const lessons = document.getElementById('lessons')
if ((item || comparison) && lessons?.textContent) {
  const bodies = JSON.parse(lessons.textContent)
  const visible = item ? [item] : (comparison?.ids.map(term) ?? [])
  for (const entry of visible) Object.assign(entry, bodies[entry.id])
}
async function start() {
  const { View } = await screen(current)
  const app = <App current={current} View={View} />
  if (root.hasChildNodes() && routes.includes(pathname)) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
void start()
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
