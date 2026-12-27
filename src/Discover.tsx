import { useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Scan,
  Search,
  Sparkles,
  Plus,
  ChevronRight,
  Layers3,
} from 'lucide-react'
import { base, entries, studioPath, indexPath, groups, labsPath, term, repo } from './catalog'
import { SearchDialog } from './Navigation'
import { comparisons, comparisonPath } from './comparisons'

const points = [
  [205, 49, 32, 'Distant ridges lose contrast as more air fills the view.'],
  [58, 77, 14, 'The crystal stays bright on its shaded side.'],
  [61, 91, 34, 'The same arch repeats across the aqueduct.'],
  [211, 54, 60, 'Specks of warm light make the still air feel alive.'],
  [94, 75, 80, 'Small waves break the reflection into bright streaks.'],
] as const
const paths = [
  { image: 209, title: 'Light a scene', ids: [117, 118, 112, 208, 219] },
  { image: 55, title: 'Build a material', ids: [33, 35, 37, 39, 54] },
  { image: 167, title: 'Design an effect', ids: [163, 164, 167, 172, 170] },
  { image: 61, title: 'Render a world', ids: [61, 79, 273, 276, 281] },
]
function Observatory() {
  const [active, select] = useState<number>()
  const [find, show] = useState(false)
  const spot = points.find((p) => p[0] === active)
  return (
    <section
      className="observatory"
      aria-label="Explore the observatory"
      onKeyDown={(e) => {
        if (e.key === 'Escape') select(undefined)
      }}
    >
      <div className="introductory">
        <div className="eyebrow">
          <Compass /> Visual game dev encyclopedia
        </div>
        <h1>
          See how
          <br />
          <em>games work.</em>
        </h1>
        <p>
          Explore {entries.length} game art and development techniques through illustrations and hands-on
          experiments.
        </p>
        <button className="startSearch" onClick={() => show(true)}>
          <Search />
          Search the encyclopedia<kbd>Ctrl K</kbd>
        </button>
        <a href={studioPath} className="portal">
          Explore the temple in 3D <ArrowRight />
        </a>
        <div className="suggestions">
          Try{' '}
          {[112, 197, 33].map((id) => (
            <a key={id} href={term(id).path}>
              {id === 33 ? 'PBR' : term(id).title}
            </a>
          ))}
        </div>
      </div>
      <div className="landscape">
        <picture>
          <source media="(max-width: 860px)" srcSet={base + '/art/observatory-small.webp'} />
          <img
            width="1902"
            height="827"
            fetchPriority="high"
            src={base + '/art/observatory.webp'}
            alt="A traveller looks toward a crystal observatory beyond a lake at dusk."
          />
        </picture>
        {points.map(([id, x, y], i) => (
          <button
            type="button"
            className="marker"
            style={
              { '--desktop': x + '%', '--phone': ((x - 35) / 65) * 100 + '%', top: y + '%' } as CSSProperties
            }
            key={id}
            aria-label={'Explore ' + term(id).title}
            aria-pressed={id === active}
            aria-controls="scene-note"
            onClick={() => select(id === active ? undefined : id)}
          >
            <Plus />
            <span>{String(i + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
      <div id="scene-note" aria-live="polite">
        {spot ? (
          <a href={term(spot[0]).path}>
            <span>
              <b>{term(spot[0]).title}</b>
              {spot[3]}
            </span>
            <ArrowUpRight />
          </a>
        ) : (
          <span>
            <Scan /> Select a point to explore the scene
          </span>
        )}
      </div>
      {find && <SearchDialog close={() => show(false)} />}
    </section>
  )
}

function Trails() {
  const [active, set] = useState<number>()
  return (
    <section className="trailSection">
      <div className="shelfTitle">
        <h2>Learning paths</h2>
        <a href={indexPath}>
          All {groups.length} topics <ArrowRight />
        </a>
      </div>
      <div className="trails">
        {paths.map(({ title, image, ids }, i) => (
          <div className="trail" key={image}>
            <button
              aria-pressed={active === i}
              aria-expanded={active === i}
              aria-controls={'trail-' + i}
              onClick={() => set(active === i ? undefined : i)}
            >
              <img alt="" width="744" height="496" src={base + '/studies/' + image + '.webp'} />
              <span>
                <small>
                  <BookOpen />
                  {ids.length} entries
                </small>
                {title}
              </span>
              <ChevronRight />
            </button>
            <ol id={'trail-' + i} hidden={active !== i}>
              {ids.map((n, j) => (
                <li key={n}>
                  <a href={term(n).path}>
                    <small>0{j + 1}</small>
                    {term(n).title}
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
export function Discover() {
  return (
    <>
      <Observatory />
      <div className="shelves">
        <Trails />
        <div className="exploreMore">
          <section>
            <div className="shelfTitle">
              <h2>Compare techniques</h2>
              <Layers3 />
            </div>
            {comparisons.map(({ slug, title, question }) => (
              <a key={slug} href={comparisonPath(slug)}>
                <div>
                  <strong>{title}</strong>
                  <p>{question}</p>
                </div>
                <ArrowUpRight />
              </a>
            ))}
          </section>
          <section>
            <div className="shelfTitle">
              <h2>Inside the labs</h2>
              <a href={labsPath}>
                All labs <ArrowRight />
              </a>
            </div>
            {[
              [112, 'Drag the divider to uncover contact shading.'],
              [108, 'Trace one point through a wave in 3D.'],
              [83, 'Probe the closest point on a curve.'],
              [197, 'Move a scout through unexplored territory.'],
              [172, 'Change a spark’s lifetime and track the plume.'],
            ].map(([n, tip]) => {
              const t = term(Number(n))
              return (
                <a key={n} href={t.path}>
                  <div>
                    <strong>{t.title}</strong>
                    <p>{tip}</p>
                  </div>
                  <ArrowUpRight />
                </a>
              )
            })}
          </section>
        </div>
        <div className="welcome">
          <Sparkles />
          <p>Help grow the workshop. Suggest a source, share a correction or propose a new topic.</p>
          <a href={repo + '/issues/new/choose'}>
            Contribute on GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </>
  )
}
