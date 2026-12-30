import { FieldStudy } from '../exercises/FieldStudy'
import { fields } from '../exercises/specs'
import { useState, useEffect } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { groups, entries, term } from '../catalog'
import { Studio } from '../temple/Studio'
import { Example } from '../practice/Example'
export function StudioHome({ notify }: { notify: (s: string) => void }) {
  const [id, select] = useState(0)
  useEffect(() => {
    function read() {
      const n = Number(new URLSearchParams(location.hash.slice(1)).get('lesson'))
      select(Number.isInteger(n) && term(n) ? n : 0)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  function change(n: number) {
    location.hash = n ? 'lesson=' + n : 'focus'
    window.scrollTo(0, 0)
  }
  return (
    <>
      <div className="labPicker">
        <a href="#focus" aria-current={!id ? 'page' : undefined}>
          Temple collection
        </a>
        <label>
          All {entries.length} techniques
          <select value={id} onChange={(e) => change(+e.currentTarget.value)}>
            <option value={0}>Choose a lesson…</option>
            {groups.map((g) => (
              <optgroup key={g.path} label={g.name}>
                {g.ids.map((k) => (
                  <option key={k} value={k}>
                    {term(k).title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        {id > 0 && (
          <div>
            <button
              aria-label="Previous lesson"
              onClick={() => change(((id + entries.length - 2) % entries.length) + 1)}
            >
              <ChevronLeft />
            </button>
            <button aria-label="Next lesson" onClick={() => change((id % entries.length) + 1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
      {id === 0 ? (
        <Studio notify={notify} />
      ) : (
        <div className="selectedStudy" key={id}>
          <h1>{term(id).title}</h1>
          <a href={term(id).path}>
            Read the lesson <ArrowUpRight />
          </a>
          <Example id={id} notify={notify} studio />
          {fields[id] && <FieldStudy id={id} studio />}
        </div>
      )}
    </>
  )
}
