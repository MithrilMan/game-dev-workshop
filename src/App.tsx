import { useState, useEffect, type ComponentType } from 'react'
import { base, profileX, repo, agentsPath, term, remember, preference, type Page } from './catalog'
import { Header, Sidebar } from './Navigation'
import { Offline } from './Offline'

type View = ComponentType<{
  saved: number[]
  notify: (message: string) => void
  toggle: (id: number) => void
}>

// The static publisher and the browser resolve the same screen before rendering.
// Each import is also an entry point for the publisher's module preload hints.
export async function screen(current: Page): Promise<{ entry: string; View: View }> {
  const { item, comparison, learning, place } = current
  if (current.landing) {
    const { Discover } = await import('./Discover')
    return { entry: 'Discover', View: Discover }
  }
  if (current.evolution) {
    const { Evolution } = await import('./evolution/Evolution')
    return { entry: 'evolution/Evolution', View: ({ notify }) => <Evolution place={place} notify={notify} /> }
  }
  if (learning) {
    const { Learn } = await import('./Learn')
    return { entry: 'Learn', View: ({ notify }) => <Learn page={learning} notify={notify} /> }
  }
  if (current.agents) {
    const { Agents } = await import('./Agents')
    return { entry: 'Agents', View: Agents }
  }
  if (current.studio) {
    const { StudioHome } = await import('./labs/StudioHome')
    return { entry: 'labs/StudioHome', View: StudioHome }
  }
  if (comparison) {
    const { Compare } = await import('./Compare')
    return { entry: 'Compare', View: () => <Compare group={comparison} /> }
  }
  if (item) {
    const { Article } = await import('./Article')
    return {
      entry: 'Article',
      View: ({ saved, notify, toggle }) => (
        <Article
          current={current}
          item={item}
          saved={saved.includes(item.id)}
          notify={notify}
          toggle={() => toggle(item.id)}
        />
      ),
    }
  }
  const { Listing } = await import('./Listing')
  return { entry: 'Listing', View: ({ saved }) => <Listing current={current} saved={saved} /> }
}
export function App({ current, View }: { current: Page; View: View }) {
  const [saved, save] = useState<number[]>([])
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (import.meta.env.DEV || !document.querySelector('link[rel=canonical]'))
      document.title = current.title + ' · Game Dev Workshop'
    const read = () =>
      save(
        preference('saved')
          .split(',')
          .map(Number)
          .filter((n) => term(n)),
      )
    read()
    window.addEventListener('storage', read)
    window.addEventListener('pageshow', read)
    const nav = document.querySelector('aside .sidebar')
    const selected = nav?.querySelector<HTMLElement>('.children [aria-current],.topic.active')
    if (nav && selected && selected.offsetTop + 50 > nav.clientHeight)
      nav.scrollTop = selected.offsetTop - nav.clientHeight * 0.5
    return () => {
      window.removeEventListener('storage', read)
      window.removeEventListener('pageshow', read)
    }
  }, [current.title])
  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => setMessage(''), 3000)
      return () => clearTimeout(timeout)
    }
  }, [message])
  const wide = current.evolution || current.landing || current.studio || current.agents || !!current.learning
  function toggle(id: number) {
    const next = saved.includes(id) ? saved.filter((n) => n !== id) : [id, ...saved]
    if (remember('saved', next.join(','))) {
      save(next)
      setMessage(next.includes(id) ? 'Entry saved' : 'Bookmark removed')
    } else setMessage('Browser storage is unavailable')
  }
  return (
    <>
      <Header current={current} count={saved.length} />
      {!wide && (
        <aside>
          <Sidebar current={current} />
        </aside>
      )}
      <main id="content" className={wide ? 'landing' : undefined}>
        <View saved={saved} notify={setMessage} toggle={toggle} />
        <footer>
          <span>
            By <a href="https://github.com/MithrilMan">MithrilMan</a> · <a href={profileX}>X / Twitter</a>
          </span>
          <a href={repo}>GitHub</a>
          <a href={agentsPath}>Agents</a>
          <a href={base + '/llms.txt'}>llms.txt</a>
          <a href={base + '/credits.txt'}>Credits & licenses</a>
          <Offline />
        </footer>
      </main>
      <div role="status" className={message ? 'toast' : ''}>
        {message}
      </div>
    </>
  )
}
