import { useEffect, useMemo, useRef, useState } from 'react'
import { crossing, drawSwing, end, interval, samples } from './action/swing'
import spec from './trailSpec'
import type { ExerciseProps } from './types'
import './action/controls.css'

type Answer = { version: number; path: string; door: string }
const motions = spec.params[0][5]!
const policies = spec.params[1][5]!

function Replay({ values, update }: ExerciseProps) {
  const [motion, policy, ms, guides] = values
  const [playing, setPlaying] = useState(false)
  const [round, setRound] = useState(false)
  const [answers, record] = useState<Answer[]>([])
  const [path, setPath] = useState('')
  const [door, setDoor] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const bars = useMemo(() => samples(!!motion, !!policy), [motion, policy])
  const bridge = bars[9].triangles
  const past = ms >= crossing
  const visible = past && ms < 1125
  const show = !!guides && !round

  useEffect(() => {
    const g = canvas.current?.getContext('2d')
    if (g) drawSwing(g, bars, ms, !!motion, show)
  }, [bars, ms, motion, show])
  // Keep the clock local to this replay. A shared URL always reopens on a still.
  const tick = useRef({ ms, update })
  tick.current = { ms, update }
  useEffect(() => {
    function stop() {
      setPlaying(false)
      setRound(false)
      record([])
    }
    window.addEventListener('hashchange', stop)
    return () => window.removeEventListener('hashchange', stop)
  }, [])
  useEffect(() => {
    if (!playing) return
    const origin = performance.now() - tick.current.ms
    let frame: number
    function advance(now: number) {
      const time = Math.min(end, Math.max(0, Math.round(now - origin)))
      tick.current.update(2, time)
      if (time === end) setPlaying(false)
      else frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [playing])
  function seek(t: number) {
    setPlaying(false)
    update(2, t)
  }
  function trial(next: number) {
    setPath('')
    setDoor('')
    setRound(true)
    update(0, 0)
    update(1, next)
    update(3, 0)
    seek(0)
  }
  function submit() {
    record([...answers, { version: policy, path, door }])
    if (answers.length === 0) trial(1 - policy)
    else {
      setRound(false)
      seek(crossing)
      update(3, 1)
    }
  }
  const action =
    ms < 675
      ? 'Guard swinging on the left'
      : !past
        ? motion
          ? 'Guard crossing the path'
          : 'Guard on the left'
        : ms < 1200
          ? 'Guard swinging on the right'
          : 'Guard lowering the blade on the right'
  const reading = visible
    ? bridge
      ? 'A bright strip spans the central path.'
      : 'The center stays open. The old tail fades on the left.'
    : ''
  return (
    <>
      <canvas
        className="actionScene"
        role="img"
        aria-label={`${action}. ${reading} A lit arch stands between two dim openings.`}
        width={1440}
        height={720}
        ref={canvas}
      />
      <div className="actionRow">
        <button
          onClick={() => {
            if (ms === end) update(2, 0)
            setPlaying(!playing)
          }}
        >
          {playing ? 'Pause' : ms === end ? 'Replay' : 'Play'}
        </button>
        <button
          aria-disabled={ms === 0}
          onClick={() => seek(Math.max(0, (Math.ceil(ms / interval) - 1) * interval))}
        >
          Back
        </button>
        <button
          aria-disabled={ms === end}
          onClick={() => seek(Math.min(end, (Math.floor(ms / interval) + 1) * interval))}
        >
          Step
        </button>
        {!round && (
          <button
            onClick={() => {
              seek(crossing)
              update(3, 1)
            }}
          >
            Inspect 750 ms
          </button>
        )}
        <b>{ms} ms</b>
        <input
          type="range"
          min={0}
          max={end}
          value={ms}
          aria-label="Elapsed"
          aria-valuetext={ms + ' ms'}
          onChange={(e) => seek(e.currentTarget.valueAsNumber)}
        />
      </div>
      {round ? (
        <div>
          <b>Blind round · {answers.length + 1} of 2</b>
          <div className="actionRow">
            <label>
              Where seemed dangerous?
              <select value={path} onChange={(e) => setPath(e.target.value)}>
                <option value="">Your impression…</option>
                <option>Across the path</option>
                <option>Only at the sides</option>
                <option>Hard to tell</option>
              </select>
            </label>
            <label>
              Which exit would you take?
              <select value={door} onChange={(e) => setDoor(e.target.value)}>
                <option value="">Your choice…</option>
                <option>Left</option>
                <option>Center</option>
                <option>Right</option>
                <option>Unsure</option>
              </select>
            </label>
          </div>
          <div className="actionRow">
            <button disabled={!path || !door} onClick={submit}>
              {answers.length ? 'Reveal both' : 'Save and switch'}
            </button>
            <button
              onClick={() => {
                setRound(false)
                setPlaying(false)
                record([])
              }}
            >
              Leave round
            </button>
          </div>
          <p>Play or step through each version. Answers stay here until you reset or leave the page.</p>
        </div>
      ) : (
        <>
          <div className="actionRow">
            <button
              onClick={() => {
                record([])
                trial(Math.floor(Math.random() * 2))
              }}
            >
              Blind round
            </button>
            <button aria-pressed={show} onClick={() => update(3, show ? 0 : 1)}>
              {show ? 'Hide guides' : 'Show guides'}
            </button>
          </div>
          {answers.length === 2 && (
            <div className="actionNote">
              <b>Your impressions · teleport</b>
              {answers.map((a) => (
                <div key={a.version}>
                  {policies[a.version]} · {a.path} · {a.door}
                </div>
              ))}
              <p>These are your choices. The replay has no hit detection or gaze tracking.</p>
            </div>
          )}
          <div className="actionRow">
            <label>
              Motion
              <select
                value={motion}
                onChange={(e) => {
                  setPlaying(false)
                  update(0, Number(e.target.value))
                }}
              >
                {motions.map((m, i) => (
                  <option key={m} value={i}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Join policy
              <select
                value={policy}
                onChange={(e) => {
                  setPlaying(false)
                  update(1, Number(e.target.value))
                }}
              >
                {policies.map((m, i) => (
                  <option key={m} value={i}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {show && (
            <>
              <div className="actionNote">
                <b>9 → 10 · {past ? bridge + ' triangles' : 'next at 750 ms'}</b>
                <div>
                  {past
                    ? motion
                      ? 'Motion is continuous. Both policies keep the join.'
                      : bridge
                        ? 'One strip spans a teleport. The blade never swept the center.'
                        : 'A new stroke leaves the path clear. The left tail fades on its own.'
                    : 'Watch the last crossbar on the left and the first one on the right.'}
                </div>
                {past && !visible && <div>The join window has faded. Return to 750 ms to inspect it.</div>}
              </div>
              <p>
                Switch motion at 712 ms to see what happened between samples. Would a distance cutoff know the
                difference?
              </p>
              <div className="actionRow">
                <button onClick={() => seek(712)}>Between samples · 712 ms</button>
              </div>
            </>
          )}
          <details>
            <summary>Stroke log · {motions[motion]}</summary>
            <table className="fieldTable actionLog">
              <caption>Triangles from the previous crossbar</caption>
              <thead>
                <tr>
                  <th>Bar</th>
                  <th>Time</th>
                  <th>Stroke</th>
                  <th>Triangles</th>
                </tr>
              </thead>
              <tbody>
                {bars.map((bar) => (
                  <tr key={bar.ms} data-now={ms >= bar.ms && ms < bar.ms + interval}>
                    <th scope="row">{bar.number}</th>
                    <td>{bar.ms} ms</td>
                    <td>{bar.stroke}</td>
                    <td>{bar.triangles}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>
      )}
    </>
  )
}
export default Replay
