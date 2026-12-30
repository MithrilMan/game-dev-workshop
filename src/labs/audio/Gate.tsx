import { useEffect, useState } from 'react'
import { audioStudies } from '../../practice/audio'
import { useSettings } from '../../settings'
import type { Rendered } from './render'
import type { Solo } from './tracks'
import { panels, eventTable, indicator } from './panels'
import { Voices, LayerGrid } from './TowerChart'
import { boundary } from './timing'
import { Timeline } from './Timeline'
import { useTransport } from './useTransport'

function reading(value: number, unit: string) {
  const suffix = value === 1 && (unit === 'voices' || unit === 'beats') ? unit.slice(0, -1) : unit
  return value + ' ' + suffix
}

type Trial = { answer: string; result: Rendered; mode: Solo }
export function Gate({ id }: { id: number }) {
  const panel = panels[id],
    music = id === 291,
    study = audioStudies[id]!
  const { values, update, share, reset } = useSettings(
    'audio',
    study.controls.map(([, min, max, start]) => [min, max, start] as const),
  )
  const [time, amount] = values
  const [solo, choose] = useState<Solo>('Mix')
  const [data, setData] = useState<{ key: string; result: Rendered } | null>(null)
  const [failed, fail] = useState(false)
  const [trial, hide] = useState<Trial>()
  const [answer, reveal] = useState('')
  const [loading, busy] = useState(false)
  const player = useTransport()
  const key = values.join(',')
  const result = data?.key === key ? data.result : null
  const reply = music ? boundary(time, amount) : 1000
  const { prediction, rows } = eventTable(id, time, amount)
  const [version, refresh] = useState(0)
  const [request, test] = useState(0)
  const modes: [Solo, string][] = [['Mix', 'Full mix'], ...panel.tracks]
  useEffect(() => {
    let valid = true
    player.stop()
    fail(false)
    hide(undefined)
    reveal('')
    busy(false)
    const job = setTimeout(async () => {
      try {
        const { renderAudio } = await import('./render')
        const result = await renderAudio(id, time, amount)
        if (valid) setData({ key, result })
      } catch {
        if (valid) fail(true)
      }
    }, 60)
    return () => {
      valid = false
      clearTimeout(job)
    }
  }, [id, key, version])
  useEffect(() => {
    if (!request) return
    let valid = true
    const [a, b, answer, mode = 'Mix'] = panel.trials[Math.floor(Math.random() * panel.trials.length)]
    busy(true)
    player.stop()
    hide(undefined)
    reveal('')
    void import('./render')
      .then(async ({ renderAudio }) => {
        const result = await renderAudio(id, a, b)
        if (valid) hide({ answer, mode, result })
      })
      .catch(() => {
        if (valid) fail(true)
      })
      .finally(() => {
        if (valid) busy(false)
      })
    return () => {
      valid = false
    }
  }, [request, id])
  function clear() {
    player.stop()
    test(0)
    hide(undefined)
    reveal('')
    busy(false)
    choose('Mix')
  }
  useEffect(() => {
    const restore = () => clear()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [])
  const lamp = player.ms >= (music ? time : id === 292 ? 800 : id === 293 ? 2000 + time * 500 : 400)
  const blind = trial || loading
  const ready = !!result && !loading && !failed
  return (
    <section className="gateLab" aria-label={panel.title} data-setting={share}>
      <div className="gateHUD">
        <strong>{panel.title}</strong>
        <span className={lamp && !blind ? 'lit' : ''}>
          {blind ? 'Listening round' : indicator(id, time, player.ms)}
        </span>
      </div>
      {blind ? (
        <div className="earTest">
          <strong>{panel.prompt}</strong>
          <p>{panel.hint}</p>
          <button disabled={!trial} onClick={() => reveal(trial!.answer)}>
            Reveal setup
          </button>{' '}
          <button onClick={clear}>Leave round</button>
          <p role="status">{answer}</p>
        </div>
      ) : id === 292 ? (
        <Voices setting={time} rule={amount} ms={player.ms} />
      ) : id === 293 ? (
        <LayerGrid setting={time} rule={amount} ms={player.ms} />
      ) : (
        <Timeline music={music} time={time} amount={amount} ms={player.ms} />
      )}
      <div className="gateBody">
        {!blind && music && (
          <div className="gateLegend">
            <span>◆ Lock {time} ms</span>
            <span>● Reply {reply} ms</span>
          </div>
        )}
        <div className="gateButtons">
          <button
            className="gatePlay"
            disabled={!ready}
            onClick={() => result && player.play(trial?.result ?? result, trial?.mode ?? solo)}
          >
            {player.playing ? '↺ Replay' : '▶ Play'}
          </button>
          <button onClick={player.stop}>Stop</button>
          <button aria-pressed={player.muted} onClick={() => player.mute(!player.muted)}>
            {player.muted ? 'Unmute' : 'Mute'}
          </button>
          <label>
            Volume{' '}
            <input
              aria-label="Volume"
              type="range"
              min="0"
              max="100"
              value={player.volume}
              aria-valuetext={player.volume + '%'}
              onChange={(e) => player.level(+e.target.value)}
            />
          </label>
        </div>
        <div role="status" className="gateStatus">
          {failed || player.error
            ? 'Audio unavailable. The chart and schedule still work.'
            : !ready
              ? 'Preparing audio…'
              : (player.playing ? 'Playing' : 'Stopped') +
                (player.muted || !player.volume ? ' · Muted' : '') +
                (blind ? ' · Hidden setup' : ' · ' + modes.find(([k]) => k === solo)?.[1])}
        </div>
        {!blind && (
          <>
            <div className="gateButtons" role="group" aria-label="Solo a track">
              {modes.map(([k, label]) => (
                <button
                  key={k}
                  aria-pressed={solo === k}
                  onClick={() => {
                    player.stop()
                    choose(k)
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            {study.controls.map(([name, min, max, , unit], i) =>
              panel.choices && i === 1 ? (
                <label className="gateRule" key={name}>
                  {name}
                  <select aria-label={name} value={amount} onChange={(e) => update(1, +e.target.value)}>
                    <option value="0">{panel.choices[0]}</option>
                    <option value="1">{panel.choices[1]}</option>
                  </select>
                </label>
              ) : (
                <label className="gateRange" key={name}>
                  {name}
                  <output>{reading(values[i], unit)}</output>
                  <input
                    aria-label={name}
                    type="range"
                    min={min}
                    max={max}
                    value={values[i]}
                    aria-valuetext={reading(values[i], unit)}
                    onChange={(e) => update(i, +e.target.value)}
                  />
                </label>
              ),
            )}
            {music && (
              <div className="gateButtons">
                {[2000, 2125, 3875].map((t) => (
                  <button key={t} onClick={() => update(0, t)}>
                    {t} ms
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        <div className="gateButtons">
          <button disabled={!ready} onClick={() => test((n) => n + 1)}>
            {trial ? 'New hidden round' : 'Blind listen'}
          </button>
          <button
            onClick={() => {
              clear()
              reset()
              refresh((n) => n + 1)
            }}
          >
            Reset
          </button>
        </div>
        {!blind && (
          <>
            <p className="gateReadout" data-ready={!!result}>
              {prediction}
            </p>
            <p className="gateMeter">
              {result ? 'Measured offline · ' + result.measurement : 'Offline measurement unavailable'}
            </p>
            <details>
              <summary>Event table &amp; method</summary>
              <table>
                <caption>Events from frame zero</caption>
                <tbody>
                  {rows.concat(result?.levels ?? []).map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>{study.method}</p>
              <p>
                48 kHz mono · fixed mix gain 0.8. {panel.note} Volume affects listening only. Device latency
                and audibility are not measured.
              </p>
            </details>
          </>
        )}
      </div>
    </section>
  )
}
