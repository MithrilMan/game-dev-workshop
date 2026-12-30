import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from 'react'
import { useSettings } from '../settings'
import { studioPath, term } from '../catalog'
import { fields, fieldKey } from './specs'
import type { ExerciseProps } from './types'

const views: Record<number, ComponentType<ExerciseProps>> = {
  148: lazy(() => import('./Cuff')),
  156: lazy(() => import('./Tread')),
  164: lazy(() => import('./Dodge')),
  167: lazy(() => import('./Trail')),
  174: lazy(() => import('./Spark')),
  239: lazy(() => import('./Meter')),
}
export function FieldStudy({ id, studio = false }: { id: number; studio?: boolean }) {
  const spec = fields[id]!,
    View = views[id],
    key = fieldKey(id)
  const { values, update, reset } = useSettings(
    key,
    spec.params.map(([, min, max, start]) => [min, max, start]),
  )
  const [mounted, mount] = useState(false)
  useEffect(() => mount(true), [])
  const [revision, bump] = useState(0)
  const box = useRef<HTMLElement>(null)
  const hash = key + '=' + values.join(',')
  const target = studio ? term(id).path + '#' + hash : studioPath + '#lesson=' + id + '&' + hash
  const changed = values.some((v, i) => v !== spec.params[i][3])
  useEffect(() => {
    const restore = () => {
      if (new URLSearchParams(location.hash.slice(1)).has(key)) box.current?.scrollIntoView()
    }
    restore()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [key])
  function restart() {
    reset()
    bump((x) => x + 1)
  }
  const controls = spec.params.map(([name, min, max, , unit, choices], i) => {
    if (id === 164 && (i === 0 || i === 3)) return null
    const v = values[i]
    const set = (n: number) => update(i, n)
    return (
      <div key={name}>
        <label htmlFor={'field-' + i}>
          {name}{' '}
          {!choices && (
            <output>
              {v}
              {unit}
            </output>
          )}
        </label>
        {choices ? (
          <select id={'field-' + i} value={v} onChange={(e) => set(+e.currentTarget.value)}>
            {choices.map((s, k) => (
              <option key={s} value={min + k}>
                {s}
              </option>
            ))}
          </select>
        ) : (
          <div>
            <button aria-label={'Decrease ' + name} disabled={v === min} onClick={() => set(v - 1)}>
              −
            </button>
            <input
              id={'field-' + i}
              type="range"
              min={min}
              max={max}
              value={v}
              aria-valuetext={v + (unit || '')}
              onChange={(e) => set(+e.currentTarget.value)}
            />
            <button aria-label={'Increase ' + name} disabled={v === max} onClick={() => set(v + 1)}>
              +
            </button>
          </div>
        )}
      </div>
    )
  })
  return (
    <section
      id="field-study"
      aria-label={spec.title}
      ref={box}
      tabIndex={-1}
      className="fieldStudy"
      data-setting={changed ? hash : undefined}
    >
      <div className="fieldTop">
        <strong>{key === 'lab' ? 'Effect lab' : 'Field study'}</strong>
        <a href={target}>{studio ? 'Open in article' : 'Open in studio'} ↗</a>
      </div>
      <h2>{spec.title}</h2>
      <p>{spec.hint}</p>
      <Suspense fallback={<p role="status">Preparing the comparison…</p>}>
        {mounted ? (
          <View controls={controls} key={revision} values={values} update={update} reset={restart} />
        ) : (
          <p>Preparing the comparison…</p>
        )}
      </Suspense>
      {id !== 167 && id !== 174 && <div className="fieldControls">{controls}</div>}
      <div className="fieldTop">
        <button onClick={restart}>Reset study</button>
        <a href={'#' + (studio ? 'lesson=' + id + '&' : '') + hash}>Link to this step</a>
      </div>
      <p className="fieldMethod">{spec.method}</p>
    </section>
  )
}
