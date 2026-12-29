import { useState, type ReactNode } from 'react'
import { Flag } from 'lucide-react'
import type { LearningPath } from '../learning'
import { Decision } from './GuidedLab'

function Board({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="caseBoard" viewBox="0 0 400 216" role="img" aria-label={label}>
      {children}
    </svg>
  )
}
function Switch({ on, set, children }: { on: boolean; set: (b: boolean) => void; children: ReactNode }) {
  return (
    <button aria-pressed={on} onClick={() => set(!on)}>
      {children} · {on ? 'On' : 'Off'}
    </button>
  )
}
const gold = '#ffc16a',
  ice = '#69ebda',
  purple = '#baaaff',
  dark = '#101729'
function Lamp() {
  const [bulb, show] = useState(true),
    [lamp, light] = useState(true)
  const [exposure, adjust] = useState(0)
  const input = (0.12 + (lamp ? 2 : 0)) * 2 ** exposure
  const mapped = input / (1 + input)
  return (
    <>
      <Board label="Side view. A wall intersects the camera ray to the bulb, while the path from the lamp to the floor stays clear.">
        <path d="M25 181H375" stroke="#8594bf" strokeWidth="3" />
        <path d="M52 74L325 179" stroke={ice} strokeWidth="2" />
        <path d="M52 74L245 55" stroke={purple} strokeDasharray="4 4" opacity={bulb ? 1 : 0.2} />
        <path d="M150 31V107H171V31Z" fill="#58658a" />
        <text x="114" y="21">
          Barrier
        </text>
        <path d="M20 60H45V88H20ZM45 72L59 62V86L45 76" fill={ice} />
        <text x="16" y="48">
          Eye
        </text>
        {lamp && (
          <>
            <path d="M245 55L220 180H376Z" fill={gold} opacity=".13" />
            <path d="M245 55L325 179" stroke={gold} strokeWidth="2" strokeDasharray="5 3" />
          </>
        )}
        <circle
          cx="245"
          cy="55"
          r="13"
          stroke={gold}
          strokeDasharray={bulb ? 'none' : '3 3'}
          fill={bulb ? (lamp ? gold : '#838395') : dark}
        />
        <text x="270" y="60">
          {bulb ? 'Bulb mesh' : 'Culled'}
        </text>
        <circle cx="325" cy="179" r="13" fill={'hsl(35 98% ' + mapped * 92 + '%)'} stroke="white" />
        <text x="233" y="207">
          Floor sample
        </text>
      </Board>
      <div className="caseTools">
        <Switch on={bulb} set={show}>
          Bulb mesh
        </Switch>
        <Switch on={lamp} set={light}>
          Light
        </Switch>
      </div>
      <label>
        Exposure · {exposure} EV
        <input type="range" min="-3" max="3" value={exposure} onChange={(e) => adjust(+e.target.value)} />
      </label>
      <p role="status">
        Exposed {input.toFixed(2)} → clipped {Math.min(1, input).toFixed(2)} or mapped {mapped.toFixed(2)}.
        The dot shows mapped brightness.
      </p>
      <p>
        Toggle the mesh alone, then the light. This side view traces one floor sample with 0.12 fill and 2
        direct units. The display model divides the exposed value by one plus itself.
      </p>
    </>
  )
}

function Door() {
  const [sun, turn] = useState(true),
    [bounce, paint] = useState(true),
    [mist, fog] = useState(false)
  return (
    <>
      <Board label="A stone passage with a flight of stairs, lit threshold and a choice of bounce light and mist.">
        <defs>
          <linearGradient id="tunnel" x2="0" y2="1">
            <stop stopColor="#182238" />
            <stop offset="1" stopColor={sun ? '#a5825d' : '#39445e'} />
          </linearGradient>
          <linearGradient id="dust" x2=".5" y2="1">
            <stop stopColor="#ffe7bd" stopOpacity=".09" />
            <stop offset="1" stopColor="#ffe7bd" stopOpacity=".66" />
          </linearGradient>
        </defs>
        <rect width="400" height="216" fill="#202c45" />
        <path d="M0 0L114 42V147L0 216M400 0L286 42V147L400 216" fill="#33415b" />
        <path d="M0 216L114 147H286L400 216" fill="#485570" />
        <path d="M160 148V59Q200 20 240 59V148Z" fill="url(#tunnel)" />
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={`M${177 - i * 3} ${100 + 8 * i}h${46 + i * 6}v4h-${46 + i * 6}z`}
            fill={sun ? '#f7cd8b' : '#53617b'}
          />
        ))}
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(200 0) scale(${side} 1)`}>
            <path d="M40 56L50 51V146L40 148Z" fill={bounce && sun ? '#cc8059' : '#303a53'} />
            {Array.from({ length: 5 }, (_, i) => (
              <rect
                key={i}
                x="50"
                y={49 + 20 * i}
                width="30"
                height="18"
                fill={side === 1 && sun ? '#ffd790' : '#43516c'}
              />
            ))}
            <path d="M44 50H86V37H44ZM44 155H86V144H44Z" fill="#697697" />
            <path d="M115 0V197H151V0Z" fill="#1e273f" />
          </g>
        ))}
        {sun && <path d="M160 148H241L127 216H10Z" fill="#f2bc71" />}
        {mist && sun && <path d="M222 0H376L179 216H0Z" fill="url(#dust)" />}
      </Board>
      <div className="caseTools">
        <Switch on={sun} set={turn}>
          Sun
        </Switch>
        <Switch on={bounce} set={paint}>
          Bounce
        </Switch>
        <Switch on={mist} set={fog}>
          Dust
        </Switch>
      </div>
      <p role="status">
        {!sun
          ? 'With no sun, there is no warm bounce or visible shaft. Only cool fill remains.'
          : mist
            ? 'The shaft crosses the lit path. Check if the stair edges still read.'
            : bounce
              ? 'Warm inner edges separate the stone frame from the passage.'
              : 'The threshold stays bright while the inner jambs fall into shade.'}
      </p>
      <p>
        Try to keep the route readable without the beam. These are painted lighting layers. Both warm spill
        and dust depend on the sun in this sketch.
      </p>
    </>
  )
}

function Shield() {
  const [zone, select] = useState(0)
  const regions = [
    [
      'Varnish',
      '0',
      '1',
      'The narrow glint belongs to a smooth layer above the colored wood. Preserve the grain under it.',
    ],
    [
      'Scratch',
      '0',
      '0',
      'The scratch breaks the coat. It exposes rough wood, so do not paint a dark metallic stripe into the base map.',
    ],
    [
      'Brass',
      '1',
      '0',
      'The exposed boss colors the reflected room. Model its profile so it still stands proud at a grazing angle.',
    ],
  ]
  return (
    <>
      <Board label="A wooden shield and a cross section of the selected finish.">
        <defs>
          <clipPath id="crest">
            <path d="M24 37L106 14L188 37Q188 165 106 201Q24 165 24 37Z" />
          </clipPath>
          <radialGradient id="boss" cx=".28" cy=".2" r=".8">
            <stop stopColor="#fff4af" />
            <stop offset=".42" stopColor="#e9a546" />
            <stop offset=".77" stopColor="#7d4022" />
            <stop offset="1" stopColor="#cd8756" />
          </radialGradient>
        </defs>
        <g clipPath="url(#crest)">
          <rect width="190" height="206" fill="#d79758" />
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} transform={'translate(' + (33 + i * 30) + ' 0)'}>
              <rect width="27" height="196" y="23" fill={i % 2 ? '#95482c' : '#b95d32'} />
              <path
                d="M10 24Q4 77 17 102T10 199M17 24Q10 82 22 102T17 199"
                fill="none"
                stroke="#ffbb74"
                opacity=".53"
              />
            </g>
          ))}
          <path d="M14 110L110 0H155L14 150M22 154L152 6H157L23 162" fill="#fff9cd" opacity=".48" />
          <path d="M38 118L86 141L68 138L132 173L52 136L70 138Z" fill="#f2ad68" />
          <circle cx="111" cy="94" r="32" fill="url(#boss)" stroke={gold} strokeWidth="3" />
        </g>
        <circle
          cx={[66, 79, 111][zone]}
          cy={[69, 144, 94][zone]}
          r="13"
          fill="none"
          stroke={ice}
          strokeWidth="3"
        />
        <text x="219" y="40">
          {regions[zone][0]}
        </text>
        <rect x="218" y="98" width="157" height="53" rx="3" fill={zone === 2 ? 'url(#boss)' : '#92472d'} />
        {zone === 0 && <rect x="218" y="84" width="157" height="12" rx="2" fill={ice} />}
        <text x="235" y="130">
          {zone === 2 ? 'Bare brass' : 'Wood'}
        </text>
        <text x="216" y="181">
          Metal {regions[zone][1]} · Coat {regions[zone][2]}
        </text>
      </Board>
      <div className="caseTools">
        {regions.map(([name], i) => (
          <button key={i} aria-pressed={i === zone} onClick={() => select(i)}>
            {name}
          </button>
        ))}
      </div>
      <p role="status">{regions[zone][3]}</p>
      <p>
        Inspect three points on the shield. The section shows material assignments at the marked spot. The
        turquoise strip represents the thin coat, drawn larger for clarity.
      </p>
    </>
  )
}

function Timeline() {
  const [life, change] = useState(800)
  const overlap = Math.max(0, life - 400)
  return (
    <>
      <Board label="Attack timeline. A burst at one second can overlap the warning that starts at 1.4 seconds.">
        {[0, 500, 1000, 1400, 2000].map((t) => (
          <g key={t} transform={'translate(' + (25 + t * 0.175) + ' 0)'}>
            <path d="M0 22V176" stroke="#394863" />
            <text y="198" textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
        <rect x="25" y="21" width="175" height="28" fill={purple} rx="4" />
        <rect x="165" y="60" width="35" height="28" fill={ice} rx="4" />
        <rect x="200" y="99" width={life * 0.175} height="28" fill={gold} rx="4" />
        <rect x="270" y="138" width="105" height="28" fill={purple} rx="4" />
        <path d="M200 12V175" stroke="white" strokeWidth="2" />
        <rect x="270" y="94" width={overlap * 0.175} height="77" fill="#fc505f" opacity=".75" />
        <text x="36" y="40" fill={dark}>
          Warning
        </text>
        <text x="105" y="80">
          Swing
        </text>
        <text x="131" y="119">
          Sparks
        </text>
        <text x="283" y="157" fill={dark}>
          Next cue
        </text>
      </Board>
      <label>
        Spark lifetime · {life} ms
        <input
          type="range"
          min="50"
          max="1000"
          step="50"
          value={life}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
      <p role="status">
        Last spark at {1000 + life} ms.{' '}
        {overlap ? overlap + ' ms overlap.' : 400 - life + ' ms clear before the next cue.'}
      </p>
      <p>
        Find the longest burst that clears in time. The white line is impact. This timeline assumes all sparks
        are born at once and treats any surviving spark as a potential distraction.
      </p>
    </>
  )
}

function Forest() {
  const [group, combine] = useState(false),
    [cull, reject] = useState(false),
    [lod, reduce] = useState(false)
  const trees = cull ? 12 : 36
  const draws = 2 * (group ? trees / 6 : trees),
    tris = 6 * 200 + (trees - 6) * (lod ? 24 : 200)
  return (
    <>
      <Board label="Six groups of six trees. The wall fully hides four groups.">
        {Array.from({ length: 6 }, (_, i) => (
          <g
            key={i}
            transform={'translate(' + (16 + (i % 3) * 125) + ' ' + (i < 3 ? 22 : 103) + ')'}
            opacity={i < 4 && cull ? 0.15 : 1}
          >
            <rect width="115" height="64" rx="6" fill="#1b2840" stroke={group ? gold : '#425675'} />
            {Array.from({ length: 6 }, (_, j) => (
              <g key={j} transform={'translate(' + (18 + j * 16) + ' ' + (j % 2 ? 34 : 12) + ')'}>
                <path d="M0 12V24" stroke={gold} strokeWidth="3" />
                <path
                  d={lod && i !== 5 ? 'M0 0L9 18H-9Z' : 'M0 0L7 9H4L9 15H6L11 19H-11L-6 15H-9L-4 9H-7Z'}
                  fill={i === 5 ? ice : '#79aecc'}
                />
              </g>
            ))}
          </g>
        ))}
        <path d="M14 177H136V94H386" stroke="#e18386" strokeWidth="8" fill="none" />
        <text x="16" y="207">
          Behind wall
        </text>
        <text x="190" y="207">
          Far
        </text>
        <text x="304" y="207">
          Near
        </text>
      </Board>
      <div className="caseTools">
        <Switch on={group} set={combine}>
          Instance
        </Switch>
        <Switch on={cull} set={reject}>
          Cull
        </Switch>
        <Switch on={lod} set={reduce}>
          LOD
        </Switch>
      </div>
      <p role="status">
        {trees} trees submitted · {draws} draws · {tris.toLocaleString('en-US')} triangles
      </p>
      <p>
        Four groups are fully hidden behind the red wall. Each tree costs two draws and 200 triangles.
        Instancing shares two draws per group. LOD reduces each distant tree to 24 triangles. These are
        illustrative counts for one pass, not timings.
      </p>
    </>
  )
}

function Patrol() {
  const [scouts, set] = useState(0),
    [known, remember] = useState(false),
    [fade, toggle] = useState(false)
  function move(n: number) {
    set(n)
    if (n) remember(true)
  }
  return (
    <>
      <Board label="Two scouts at a doorway. The room remains explored after they withdraw but the guard disappears.">
        <rect
          x="169"
          y="21"
          width="209"
          height="174"
          rx="5"
          fill={scouts ? '#204f54' : known ? '#313f5d' : '#060b18'}
        />
        <path d="M166 192V132M166 83V23" stroke="#8794b8" strokeWidth="9" />
        {known && (
          <path d="M217 160V132H249V160ZM295 54H347V80H295Z" stroke="#b6bcda" strokeWidth="3" fill="none" />
        )}
        {scouts > 0 && (
          <>
            <path d="M277 91L292 106L277 121L262 106Z" fill="#ff8988" />
            <text x="252" y="144">
              Guard
            </text>
          </>
        )}
        {[1, 2].map((n) => (
          <g key={n} transform={'translate(' + (scouts >= n ? 166 : 58) + ' ' + (n === 1 ? 98 : 117) + ')'}>
            <circle r="8" fill={n === 1 ? ice : gold} />
          </g>
        ))}
        <text x="14" y="52">
          Scouts
        </text>
        <text x="200" y="46">
          {scouts ? 'Visible' : known ? 'Remembered' : 'Unknown'}
        </text>
        <rect x="33" y="75" width="51" height="65" rx="5" opacity={fade ? 0.12 : 1} fill="#747c97" />
        <text x="34" y="169">
          Pier
        </text>
      </Board>
      <div className="caseTools">
        {['Retreat', 'One scout', 'Both scouts'].map((l, i) => (
          <button key={i} aria-pressed={scouts === i} onClick={() => move(i)}>
            {l}
          </button>
        ))}
        <Switch on={fade} set={toggle}>
          Fade pier
        </Switch>
        <button
          onClick={() => {
            set(0)
            remember(false)
            toggle(false)
          }}
        >
          Reset
        </button>
      </div>
      <p role="status">
        {scouts} at door · {known ? 'Explored' : 'Unexplored'} ·{' '}
        {scouts ? 'Guard visible' : 'No live guard information'}
      </p>
      <p>
        Send both scouts, leave one, then retreat. Fade the foreground pier. This board stores exploration
        until reset or reload. Each scout at the door sees the whole room. The pier only affects the camera.
      </p>
    </>
  )
}
const cases: Record<string, () => ReactNode> = {
  'render-a-frame': Lamp,
  'light-a-scene': Door,
  'build-a-material': Shield,
  'design-an-effect': Timeline,
  'render-a-world': Forest,
  'tactical-visibility': Patrol,
}
export function Finale({ course }: { course: LearningPath }) {
  const Experiment = cases[course.slug]
  return (
    <section id="challenge" className="courseBody finale">
      <div>
        <div className="courseMeta">
          <Flag />
          Final challenge
        </div>
        <h2>{course.project.title}</h2>
        <p>{course.challenge}</p>
        <div className="caseStudy">
          <Experiment />
        </div>
      </div>
      <div className="courseNote">
        <h3>Make the call</h3>
        <Decision check={course.project.test} seed={course.stages[0].id} />
        <details className="worked">
          <summary>Compare with a worked solution</summary>
          <p>{course.project.solution}</p>
          <h3>How to test it</h3>
          <p>{course.project.proof}</p>
        </details>
      </div>
    </section>
  )
}
