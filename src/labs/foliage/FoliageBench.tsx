import { useEffect, useRef, useState } from 'react'
import { Leaf, Pause, Play, RotateCcw } from 'lucide-react'
import type { Lesson } from '../contract'
import { useSettings } from '../../settings'
import type { prepare } from './fern'

type View = ReturnType<typeof prepare>
const percent = (v: number) => Math.round(v * 100) + '%'
export function FoliageBench({ lesson }: { lesson: Lesson }) {
  const {
    values: [shift, level],
    update,
    reset,
    share,
  } = useSettings(
    'model',
    lesson.controls.map(([, min, max, start]) => [min, max, start]),
  )
  const [playing, play] = useState(false)
  const [view, setView] = useState<View>()
  const [result, report] = useState<ReturnType<View['draw']>>()
  const [failed, fail] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const samples = 2 ** level
  const kept = Math.round((result?.alpha ?? 0) * samples)
  const resolvedCount = Math.round((result?.coverage ?? 0) * samples)
  useEffect(() => {
    let instance: View | undefined,
      alive = true
    import('./fern')
      .then(({ prepare }) => {
        if (!alive) return
        instance = prepare(canvas.current!)
        setView(instance)
      })
      .catch(() => {
        if (alive) fail(true)
      })
    return () => {
      alive = false
      instance?.dispose()
    }
  }, [])
  useEffect(() => {
    if (!view) return
    report(view.draw(shift / 100, samples))
  }, [view, shift, samples])
  useEffect(() => {
    if (!playing) return
    let direction = 1,
      position = shift
    const timer = window.setInterval(() => {
      if (document.hidden) return
      if (position >= 100) direction = -1
      if (position <= 0) direction = 1
      position += direction
      update(0, position)
    }, 36)
    // A selected preset must stay put even when the previous view was playing.
    const stop = () => play(false)
    window.addEventListener('hashchange', stop)
    return () => {
      clearInterval(timer)
      window.removeEventListener('hashchange', stop)
    }
  }, [playing])
  return (
    <div className="bench fern" data-setting={share}>
      <div className="benchInner">
        <div className="benchHead">
          <span>
            <Leaf /> Leaf edge
          </span>
          <button disabled={!view} onClick={() => play(!playing)}>
            {playing ? <Pause /> : <Play />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => {
              play(false)
              reset()
            }}
          >
            <RotateCcw /> Reset
          </button>
        </div>
        <div className="fernLabels">
          <span>Cutoff at 0.5</span>
          <span>Alpha-to-Coverage</span>
        </div>
        <canvas
          ref={canvas}
          width="1344"
          height="528"
          tabIndex={0}
          aria-label="One fern tip shown twice, with a magnified nine by nine pixel area on each side. The gold outlines mark the same pixel."
          aria-describedby="studyHelp"
        />
        <div className="fernLabels fernValues">
          <span>{result ? percent(result.cutoff) + ' leaf' : '…'}</span>
          <span>{result ? percent(result.coverage) + ' leaf' : '…'}</span>
        </div>
        <div className="benchReadout" role="status" aria-live={playing ? 'off' : 'polite'}>
          {result ? (
            <>
              {result.gpu ? 'WebGL resolve' : 'Simulated resolve'} · {samples}× MSAA · Alpha{' '}
              {result.alpha.toFixed(3)}
            </>
          ) : failed ? (
            'Study unavailable. Try the sample diagram in the lesson.'
          ) : (
            'Preparing the fern…'
          )}
        </div>
        <fieldset disabled={!view}>
          <label>
            <span>
              Leaf shift <output>{(shift / 100).toFixed(2)} px</output>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={shift}
              aria-label="Leaf shift"
              aria-valuetext={(shift / 100).toFixed(2) + ' pixels'}
              onChange={(e) => {
                play(false)
                update(0, e.currentTarget.valueAsNumber)
              }}
            />
          </label>
          <div className="fernCounts" role="group" aria-label="MSAA samples">
            {[1, 2, 3].map((l) => (
              <button key={l} aria-pressed={level === l} onClick={() => update(1, l)}>
                {2 ** l}×
              </button>
            ))}
          </div>
        </fieldset>
        {result && (
          <div className="fernMasks">
            <strong>
              Prediction · {kept} of {samples} samples
            </strong>
            <div aria-hidden="true">
              {['Triangle', 'Alpha', 'Leaf'].map((name, i) => (
                <div className="fernMask" key={name}>
                  <div
                    className="fernDots"
                    style={{ gridTemplateColumns: 'repeat(' + samples / 2 + ', 10px)' }}
                  >
                    {Array.from({ length: samples }, (_, k) => (
                      <span key={k} className={i === 0 || k < kept ? 'filled' : ''} />
                    ))}
                  </div>
                  {name}
                </div>
              ))}
            </div>
            <span className="fernExplain">
              {result.gpu
                ? resolvedCount === kept
                  ? 'WebGL gives the same count. The dots show one possible pattern.'
                  : 'WebGL gives about ' +
                    resolvedCount +
                    ' of ' +
                    samples +
                    ' here. The dots use simple rounding.'
                : 'WebGL could not render this sample count. Both views use the prediction.'}
            </span>
          </div>
        )}
        <p id="studyHelp">{lesson.observation}</p>
        <details className="behind">
          <summary>How this study works</summary>
          <p>{lesson.method}</p>
        </details>
      </div>
    </div>
  )
}
