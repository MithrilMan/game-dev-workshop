import { useState } from 'react'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { term, home } from './catalog'
import { comparisons, comparisonPath } from './comparisons'
import { drawing, plates } from './illustrations'
import { Shade } from './Diagram'

export function Compare({ group }: { group: (typeof comparisons)[number] }) {
  const [pair, pick] = useState([group.ids[0], group.ids.at(-1)!])
  const [levels, adjust] = useState<Record<number, number>>({})
  const [baseline, show] = useState<Record<number, boolean>>({})
  return (
    <article className="matchup">
      <nav className="crumb">
        <a href={home}>Workshop</a>
        <ChevronRight />
        Compare techniques
      </nav>
      <h1>{group.title}</h1>
      <p className="intro">
        {group.question} Picture the situation in a game. {group.scene}
      </p>
      <Shade />
      <div className="duo">
        {pair.map((id, i) => {
          const t = term(id),
            p = plates[id],
            amount = levels[id] ?? 76
          return (
            <section key={i}>
              <select
                aria-label={'Technique ' + (i + 1)}
                value={id}
                onChange={(e) => {
                  const n = Number(e.target.value)
                  pick(pair.includes(n) ? [...pair].reverse() : pair.map((v, j) => (j === i ? n : v)))
                }}
              >
                {group.ids.map((n) => (
                  <option key={n} value={n}>
                    {term(n).title}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 240 140"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: drawing(id, !baseline[id], amount) }}
              />
              <div>
                <button
                  className="button"
                  aria-pressed={!!baseline[id]}
                  onClick={() => show({ ...baseline, [id]: !baseline[id] })}
                >
                  Show baseline
                </button>
                <h2>{p.labels[baseline[id] ? 0 : 1]}</h2>
                <p>{p.caption}</p>
                {p.control && (
                  <label className="control">
                    {p.control}
                    <input
                      type="range"
                      disabled={!!baseline[id]}
                      min="0"
                      max="100"
                      value={amount}
                      aria-label={p.control}
                      style={{ '--level': amount + '%' } as React.CSSProperties}
                      onChange={(e) => adjust({ ...levels, [id]: +e.target.value })}
                    />
                  </label>
                )}
                <p>{t.guide}</p>
                <p>
                  <b>Trade-off</b> · {t.limit}
                </p>
                <a href={t.path}>
                  Read about {t.acronym || t.title}
                  <ArrowUpRight />
                </a>
              </div>
            </section>
          )
        })}
      </div>
      <div className="prose">
        <h2>How to read this comparison</h2>
        <p>{group.insight}</p>
        <p>
          These diagrams illustrate the decisions behind each technique. They show no measured performance
          data.
        </p>
      </div>
      <h2>More comparisons</h2>
      <div className="related">
        {comparisons
          .filter((c) => c !== group)
          .map((c) => (
            <a key={c.slug} href={comparisonPath(c.slug)}>
              {c.title}
              <ArrowUpRight />
            </a>
          ))}
      </div>
    </article>
  )
}
