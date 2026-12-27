import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { routes, base, redirects } from './catalog'
import './styles.css'
import './discover.css'
const root = document.getElementById('root')!
const pathname = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
const app = <App path={redirects[pathname] ?? pathname} />
if (root.hasChildNodes() && routes.includes(pathname)) hydrateRoot(root, app)
else createRoot(root).render(app)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register(base + '/sw.js').catch(() => {}))
}
