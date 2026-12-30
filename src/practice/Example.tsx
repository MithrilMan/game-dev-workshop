import { Cut } from '../exercises/Cut'
import { useEffect, useState, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLessonPanel } from '../labs/useLessonPanel'
import { settingsHash } from '../settings'
import { compactStudy } from '../labs/studies'
import { Bench } from '../labs/Bench'
import { Studio } from '../temple/Studio'
import { Decision } from '../learn/GuidedLab'
import { BadgeLab } from '../learn/BadgeLab'
import { lessonFor } from '../learn/lessons'
import { base, studioPath } from '../catalog'
import { articleHash, articleTemple, special } from './modes'
import { exercises } from './catalog'
import { StyleStudy } from './StyleStudy'

type Props = {
  id: number
  notify: (message: string) => void
  studio?: boolean
}
export function Example(props: Props) {
  return props.id === 294 ? <Cut studio={props.studio} /> : <Comparison {...props} />
}
function Comparison({ id, notify, studio = false }: Props) {
  const temple = articleTemple(id)
  const study = !temple && !special[id] ? compactStudy(id) : undefined
  const model = study?.linkKey === 'model' ? study : undefined
  const panel = useLessonPanel(!studio)
  const [recorded, fail] = useState(false)
  const [a, b, watch] = exercises[id]
  const root = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState('')
  const [active, select] = useState('')
  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(location.hash.slice(1))
      params.delete('lesson')
      // A copied article URL can also carry independent diagram controls.
      const badge = params.get('badge')
      select('#' + (id === 35 && badge ? new URLSearchParams({ badge }) : params))
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
    }
  }, [id])
  useEffect(() => {
    if ((studio && !model) || temple || recorded) return
    const el = root.current!
    const read = () => setLive(el.querySelector<HTMLElement>('[data-setting]')?.dataset.setting ?? '')
    const observer = new MutationObserver(read)
    observer.observe(el, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-setting'],
    })
    read()
    return () => observer.disconnect()
  }, [id, studio, temple, recorded])
  const state = recorded ? active.slice(1) : live
  // Match the state actually rendered, including implicit defaults on compact links.
  const current = new URLSearchParams(live)
  const selectedModel =
    model && !current.has('orbit')
      ? (current.get('model') ?? model.controls.map((axis) => axis[3]).join(','))
      : undefined
  function apply(hash: string) {
    const diagram = !studio && model && new URLSearchParams(settingsHash().slice(1)).get('diagram')
    const target = studio
      ? '#lesson=' + id + '&' + hash.slice(1)
      : diagram
        ? hash + '&' + new URLSearchParams({ diagram })
        : hash
    history.replaceState(history.state, '', target)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }
  return (
    <div
      ref={panel}
      className={studio ? 'studioPractice' : 'lessonPlay articlePractice'}
      id={studio ? undefined : 'playground'}
    >
      <div className="tryPair">
        <div role="group" aria-label="Compare setups" aria-describedby="setupObservation">
          {(id === 35 ? lessonFor(35).cues : [a, b]).map((cue, i) => (
            <button
              key={i}
              aria-pressed={model ? selectedModel === cue[1].join(',') : active === articleHash(id, cue)}
              onClick={() => apply(articleHash(id, cue))}
            >
              <b>{i + 1}</b>
              {cue[0]}
            </button>
          ))}
          {!studio && !temple && (
            <a
              href={studioPath + '#lesson=' + id + (state ? '&' + state : '')}
              aria-label="Open in studio"
              title="Open in studio"
            >
              <ArrowUpRight />
            </a>
          )}
        </div>
        <p id="setupObservation">{watch}</p>
      </div>
      <div
        ref={root}
        // Model highlights already follow data-setting. Rendering between a native
        // select's input and change events would restore its previous value.
        onInput={model ? undefined : () => select('')}
        onClick={(e) => {
          if ((e.target as Element).closest('button')) select('')
        }}
        onKeyDown={(e) => {
          if (e.target instanceof HTMLCanvasElement) select('')
        }}
        onPointerMove={(e) => {
          if (e.buttons && e.target instanceof HTMLCanvasElement) select('')
        }}
      >
        {id === 35 ? (
          recorded ? (
            <RecordedBadge active={active} />
          ) : (
            <BadgeLab id={35} fail={fail} />
          )
        ) : special[id] ? (
          <StyleStudy id={id} />
        ) : temple ? (
          <Studio topic={id} embedded={temple} notify={notify} />
        ) : (
          <Bench id={id} />
        )}
      </div>
    </div>
  )
}
function RecordedBadge({ active }: { active: string }) {
  const cues = lessonFor(35).cues
  const index = Math.max(
    0,
    cues.findIndex((c) => articleHash(35, c) === active),
  )
  return (
    <div className="presetStill" data-setting={active.slice(1)}>
      <div style={{ aspectRatio: '600/440' }}>
        <img
          src={base + '/learn/35.webp'}
          alt={cues[index][0] + ' on the compass'}
          style={{
            transform: 'translateY(' + (-100 * index) / cues.length + '%)',
          }}
        />
      </div>
      <p role="status">WebGL unavailable. Compare the three recorded views above.</p>
    </div>
  )
}
export function PracticeCheck({ id }: { id: number }) {
  const [, , , ...check] = exercises[id]
  return (
    <section className="practiceCheck">
      <h2>Test your intuition</h2>
      <Decision check={check} seed={id} />
    </section>
  )
}
