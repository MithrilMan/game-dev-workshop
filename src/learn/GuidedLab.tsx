import { base } from '../catalog'
import { useState, useRef, useEffect } from 'react'
import { Link2 } from 'lucide-react'
import { Bench } from '../labs/Bench'
import { presetHash } from './presets'
import { Studio } from '../temple/Studio'
import { findExperiment } from '../temple/experiments'
import { settingsHash } from '../settings'
import type { Cue, Lesson, Checkpoint } from './curriculum'
import { samples } from './samples'
import { BadgeLab } from './BadgeLab'

export function GuidedLab({ stage, notify }: { stage: Lesson; notify: (message: string) => void }) {
  const { id, cues } = stage
  const key = findExperiment(id)

  const lab = useRef<HTMLDivElement>(null)
  const [selected, select] = useState<Cue>()
  const [recorded, fail] = useState(false)
  useEffect(() => {
    const el = lab.current!
    const resize = new ResizeObserver(() => el.style.setProperty('--labHeight', el.offsetHeight + 'px'))
    resize.observe(el)

    const unavailable = () => fail(true)
    const sync = () => select(cues.find((c) => presetHash(id, c) === location.hash))
    sync()
    if (!window.WebGL2RenderingContext) unavailable()
    el.addEventListener('webglcontextcreationerror', unavailable, true)
    el.addEventListener('webglcontextlost', unavailable, true)
    window.addEventListener('hashchange', sync)
    return () => {
      resize.disconnect()
      el.removeEventListener('webglcontextcreationerror', unavailable, true)
      el.removeEventListener('webglcontextlost', unavailable, true)
      window.removeEventListener('hashchange', sync)
    }
  }, [id, cues])
  function activate(cue: Cue) {
    history.replaceState(history.state, '', presetHash(id, cue))
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }
  const current = selected ?? (recorded ? cues[0] : undefined)
  async function copy() {
    const url = location.pathname + location.search + (recorded ? presetHash(id, current!) : settingsHash())
    history.replaceState(history.state, '', url)
    try {
      await navigator.clipboard.writeText(location.href)
      notify('Experiment link copied')
    } catch {
      notify('Copy the link in your address bar')
    }
  }
  return (
    <div
      className="lessonPlay"
      id="playground"
      ref={lab}
      onInput={() => select(undefined)}
      onPointerDown={(e) => {
        if ((e.target as Element).closest('canvas,.splitInput')) select(undefined)
      }}
      onKeyDown={(e) => {
        if ((e.target as Element).closest('canvas')) select(undefined)
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('.badgeLab button,.bench button,.studio button')) select(undefined)
      }}
    >
      <div className="cueBar">
        <div>
          <strong>{recorded ? 'Recorded setups' : 'Compare setups'}</strong>
          <button onClick={copy}>
            <Link2 />
            Copy setup
          </button>
        </div>
        <div role="group" aria-label="Experiment presets">
          {cues.map((cue, i) => (
            <button key={cue[0]} aria-pressed={current === cue} onClick={() => activate(cue)}>
              <span>{i + 1}</span>
              {cue[0]}
            </button>
          ))}
        </div>
      </div>
      {recorded ? (
        <div className="presetStill">
          <div style={{ aspectRatio: samples[id] ? '600/440' : '600/320' }}>
            <img
              src={base + '/learn/' + id + '.webp'}
              alt={current![0] + ' · ' + stage.question}
              style={{ transform: 'translateY(' + (-100 * cues.indexOf(current!)) / cues.length + '%)' }}
            />
          </div>
          <p role="status">
            <strong>{current![0]}</strong> · Live WebGL unavailable. Compare the recorded views above. Custom
            settings need the live renderer.
          </p>
        </div>
      ) : samples[id] ? (
        <BadgeLab id={id} fail={fail} />
      ) : key ? (
        <Studio topic={id} embedded={key} notify={notify} />
      ) : (
        <Bench id={id} />
      )}
    </div>
  )
}

export function Decision({ check, seed }: { check: Checkpoint; seed: number }) {
  const [choice, choose] = useState<string>()
  const [prompt, correct, other, reason] = check
  const options = seed % 2 ? [other, correct] : [correct, other]
  return (
    <div className="decision" role="group" aria-label={prompt}>
      <strong>{prompt}</strong>
      {options.map((o) => (
        <button key={o} aria-pressed={choice === o} onClick={() => choose(o)}>
          {o}
        </button>
      ))}
      <div role="status">
        {choice && (
          <p>
            <b>{choice === correct ? 'Correct. ' : 'Look again. '}</b>
            {reason}
          </p>
        )}
      </div>
    </div>
  )
}
