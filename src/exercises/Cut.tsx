import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Square, Play, RotateCcw, FlipHorizontal2 } from 'lucide-react'
import { base, studioPath, type Term } from '../catalog'
import { useSettings } from '../settings'
import { special } from '../practice/modes'
import { exercises, restaurantReadings } from '../practice/catalog'
import { useLessonPanel } from '../labs/useLessonPanel'

const looks = ['Ahead', 'Up', 'Down']
const subjects = ['Ferry', 'Stranger', 'Sea serpent', 'Key']
const showLook = [
  'The sailor looks across the harbor.',
  'The sailor tilts her head back to look up.',
  'The sailor looks down toward the pier.',
]
const showSubject = [
  'A ferry pulls into port.',
  'A man watches from a doorway.',
  'A sea serpent towers above the cranes.',
  'A brass key lies on the wet boards.',
]
const interpretations = [
  [
    'She might be expecting a passenger. Try the stranger with the same glance. Does she still seem to be waiting?',
    'She looks right and he looks left. Now have her look down. Does he still seem to be returning her gaze?',
    'We see the creature, but has she noticed how high it rises? Have her look up and play the scene again.',
    'Her eyes lead us across the harbor. The key on the ground may feel like a clue meant for us. Try having her look down.',
  ],
  [
    'Her eyes lead us into the sky. You might expect a shot of the smokestack. What changes if you have her look straight ahead?',
    'She looks high above the dock, but the man appears to be on her level. Is he the one she saw, or is he watching her?',
    'Before we see the creature, the tilt of her head already tells us something about its size. Try the same cut with her looking down.',
    'If the key is on the ground, what caught her eye overhead? Try Down. Does she seem to have noticed the key this time?',
  ],
  [
    'The ferry appears while she’s studying the boards. You could use this cut to tell us that her ride is here before she notices it.',
    'He may have seen her before she saw him. If you want them to exchange a look, try Ahead.',
    'We can see the danger towering over her while she looks at the ground. Try Up instead. When do you think she spots it?',
    'Her eyes take us straight to the wet boards. If she bent down to pick up the key now, would you need a wider shot to understand why?',
  ],
]

const cutAt = 1650,
  endAt = 3600
// Both sheets contain four equal panels. A narrow inset keeps adjacent frame edges out of view.
function Frame({ sheet, slot, alt = '' }: { sheet: 'looks' | 'reveals'; slot: number; alt?: string }) {
  return (
    <span className="shot" data-slot={slot}>
      <img
        src={base + '/eyeline/' + sheet + '.webp'}
        alt={alt}
        draggable={false}
        style={{ left: slot % 2 ? '-101.5%' : '-0.5%', top: slot > 1 ? '-101.5%' : '-0.5%' }}
      />
    </span>
  )
}

function Rain() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current?.getContext('2d')
    if (!c) return
    let next = 0
    const start = performance.now()
    const draw = (now: number) => {
      const t = (now - start) / 1000
      c.clearRect(0, 0, 800, 450)
      for (let i = 0; i < 110; i++) {
        const depth = 1 + ((i * 13) % 9) * 0.12
        const x = ((i * 107.6 + 900 - 46 * t * depth) % 880) - 40
        const y = ((i * 69 + 320 * t * depth) % 490) - 20
        c.strokeStyle = 'rgba(185,221,246,' + 0.085 * depth + ')'
        c.lineWidth = depth * 0.62
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x - 1.25 * depth, y + 8 * depth)
        c.stroke()
      }
      next = requestAnimationFrame(draw)
    }
    next = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(next)
  }, [])
  return <canvas aria-hidden ref={ref} width={800} height={450} />
}

const storyboard = { key: 'cut', ranges: special[294]!.axes.map(([, lo, hi, d]) => [lo, hi, d] as const) }
const restaurant = { key: 'reverse', ranges: [[0, 1, 0] as const] }

export function RestaurantOpening({ item }: { item: Term }) {
  const {
    values: [flipped],
    update,
    share,
  } = useSettings(restaurant.key, restaurant.ranges, storyboard)
  const src = base + '/studies/' + item.id + '.webp'
  return (
    <div className="illustratedOpening" data-setting={share}>
      <p className="intro">{item.guide}</p>
      <figure className="study">
        <div className="cutDuo">
          <img
            src={src}
            width="1774"
            height="887"
            alt={
              flipped
                ? 'He smiles to the right. In the next shot, the woman also looks to the right.'
                : item.study
            }
          />
          {!!flipped && <img className="cutFlip" src={src} width="1774" height="887" alt="" />}
        </div>
        <figcaption>
          <button type="button" aria-pressed={!!flipped} onClick={() => update(0, 1 - flipped)}>
            <FlipHorizontal2 />
            Flip her shot
          </button>
          <span role="status">
            {flipped
              ? 'Both look to the right. Is someone else there?'
              : 'He looks right. She looks back to the left.'}
          </span>
        </figcaption>
      </figure>
      <div>
        <p>{restaurantReadings[flipped]}</p>
        <p>{item.intro}</p>
      </div>
    </div>
  )
}

export function Cut({ studio = false }: { studio?: boolean }) {
  const panel = useLessonPanel(!studio)
  const {
    values: [subject, gaze, shot],
    update,
    reset,
    share,
  } = useSettings(storyboard.key, storyboard.ranges, studio ? undefined : restaurant)
  const [playing, play] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, fail] = useState(false)
  const scene = useRef<HTMLDivElement>(null)
  const [, , prompt] = exercises[294]
  useEffect(() => {
    const media = Array.from(scene.current!.querySelectorAll('img'))
    let active = true
    Promise.all(media.map((img) => img.decode())).then(
      () => {
        if (active) setReady(true)
      },
      () => {
        if (active) fail(true)
      },
    )
    return () => {
      active = false
    }
  }, [])
  function stop() {
    play(false)
  }
  useEffect(() => {
    window.addEventListener('hashchange', stop)
    document.addEventListener('visibilitychange', stop)
    return () => {
      window.removeEventListener('hashchange', stop)
      document.removeEventListener('visibilitychange', stop)
    }
  }, [])
  // Use the same hard cut and shot lengths for every pairing. Shared links always open on a still.
  const change = useRef(update)
  change.current = update
  useEffect(() => {
    if (!playing) return
    const cut = window.setTimeout(() => change.current(2, 1), cutAt)
    const end = window.setTimeout(stop, endAt)
    return () => {
      clearTimeout(cut)
      clearTimeout(end)
    }
  }, [playing])
  function start() {
    if (playing) {
      stop()
      return
    }
    update(2, 0)
    play(true)
  }
  function select(index: number, value: number) {
    stop()
    update(index, value)
    update(2, index === 0 ? 1 : 0)
  }
  const description = shot ? showSubject[subject] : showLook[gaze]
  const link = studioPath + '#lesson=294' + (share ? '&' + share : '')
  return (
    <div
      ref={panel}
      className={studio ? 'studioPractice' : 'lessonPlay articlePractice'}
      id={studio ? undefined : 'playground'}
    >
      <div className="cutStudy" data-setting={share} data-cut={shot}>
        <div className="cutHead">
          <h2>What did she see?</h2>
          {!studio && (
            <a href={link} aria-label="Open in studio" title="Open in studio">
              <ArrowUpRight />
            </a>
          )}
        </div>
        <p>{prompt}</p>
        <div className="cutMonitor" ref={scene}>
          <div hidden={!!shot}>
            <Frame sheet="looks" slot={gaze + 1} alt={showLook[gaze]} />
          </div>
          <div hidden={!shot}>
            <Frame sheet="reveals" slot={subject} alt={showSubject[subject]} />
          </div>
          {playing && <Rain />}
          <span className="cutCount">Shot {shot + 1} of 2</span>
          {playing && <div className="cutProgress" style={{ animationDuration: endAt + 'ms' }} />}
        </div>
        <span role="status" className="cutDescription">
          {description}
        </span>
        <div className="cutTransport">
          <button className="cutPlay" disabled={!ready} onClick={start}>
            {playing ? <Square /> : <Play />}
            {playing ? 'Stop' : 'Play scene'}
          </button>
          <div role="group" aria-label="Show a still">
            {['Shot 1', 'Shot 2'].map((s, i) => (
              <button
                key={i}
                aria-pressed={i === shot}
                onClick={() => {
                  stop()
                  update(2, i)
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            aria-label="Reset scene"
            title="Reset scene"
            onClick={() => {
              stop()
              reset()
            }}
          >
            <RotateCcw />
          </button>
        </div>
        {failed && (
          <p role="alert">Use Shot 1 and Shot 2 to read the scene while the pictures are unavailable.</p>
        )}
        <div className="tryPair">
          <fieldset>
            <legend>Where does she look?</legend>
            <div className="cutLooks">
              {looks.map((s, i) => (
                <button key={s} onClick={() => select(1, i)} aria-pressed={gaze === i}>
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>What do we see next?</legend>
            <div className="cutSubjects">
              {subjects.map((s, i) => (
                <button key={s} onClick={() => select(0, i)} aria-pressed={subject === i}>
                  <Frame sheet="reveals" slot={i} />
                  <span>{s}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="cutReading" aria-live="polite">
          {!playing && shot
            ? interpretations[gaze][subject]
            : !playing
              ? 'You can play the whole scene or step through the two shots at your own pace.'
              : ''}
        </p>
      </div>
    </div>
  )
}
