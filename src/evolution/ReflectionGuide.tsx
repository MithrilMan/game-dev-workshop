import { base, term } from '../catalog'
import { turnQuestion, turnLimit, traceResult, turns, type Turn } from './reflection'

type Point = Turn['recorded']
type Props = {
  turn?: Turn
  choose: (turn: Turn) => void
  point?: Point
  recorded: boolean
  revealed: boolean
  reveal: (active: boolean) => void
  split: number
}

export function TraceMarker({ point }: { point: Point }) {
  return (
    <div
      className="evTraceMark"
      aria-hidden="true"
      style={{
        left: ((point.x + 0.5) / point.width) * 100 + '%',
        top: ((point.y + 0.5) / point.height) * 100 + '%',
      }}
    />
  )
}

// One tenth of the recorded width. Keep the image upright, including the inverted reflection.
function Detail({ view, row, label }: { view: Turn; row: number; label: string }) {
  return (
    <figure>
      <div
        style={{
          backgroundImage: 'url("' + view.still + '")',
          backgroundPosition: 'center ' + (100 * (row - 56)) / (630 - 112) + '%',
        }}
      />
      <figcaption>{label}</figcaption>
    </figure>
  )
}

export function ReflectionGuide({ turn, choose, point, recorded, revealed, reveal, split }: Props) {
  return (
    <section className="evTrace" aria-labelledby="turnQuestion">
      <strong id="turnQuestion">{turnQuestion}</strong>
      <p>
        Look below the orange sign near the center. Which symbol can you still identify on the road when you
        tilt down? Try A, B, then A again.
      </p>
      <div className="evTraceButtons">
        {turns.map((t) => (
          <button key={t.label} aria-pressed={t === turn} onClick={() => choose(t)}>
            {t.label}
          </button>
        ))}
        <button disabled={!turn} aria-expanded={revealed} onClick={() => reveal(!revealed)}>
          {revealed ? 'Hide trace' : 'Reveal trace'}
        </button>
      </div>
      {turn && (
        <p>
          Only the camera tilt changes between A and B. Use Split to sweep across the road. Both sides keep
          Dynamic Wetness at the same instant. Only the right side adds screen space reflections.
        </p>
      )}
      {turn && revealed && (
        <>
          <div className="evTraceResult" role="status">
            {point ? (
              <>
                <b>
                  {recorded ? 'Recorded' : 'Live'} · {traceResult(point.code)}
                </b>
                <span>
                  With reflections · pixel ({point.x}, {point.y}) from top left in {point.width} ×{' '}
                  {point.height}
                  {split > (100 * (point.x + 0.5)) / point.width && ' · hidden by the left image'}
                </span>
              </>
            ) : (
              'Move the divider left to see the reflected side.'
            )}
          </div>
          <div className="evTraceStrip" aria-label="Recorded details with reflections enabled">
            <figure>
              <div
                style={{
                  backgroundImage: 'url("' + base + '/scenery/signs.webp")',
                  backgroundSize: '400% auto',
                  backgroundPosition: 'right 39%',
                }}
              />
              <figcaption>Artwork</figcaption>
            </figure>
            <Detail view={turns[0]} row={74} label="A · Sign" />
            <Detail view={turns[0]} row={turns[0].recorded.y} label="A · Road" />
            <Detail view={turns[1]} row={turns[1].recorded.y} label="B · Road" />
          </div>
          <p>
            Recorded close-ups · The ring follows a fixed point on the pavement.{' '}
            {turn.description}
          </p>
          <p>{turnLimit} If the turn matters, repeat the symbol directly on the route.</p>
          <a href={term(251).path + '#playground'}>Try missing a visible object with too few samples →</a>
        </>
      )}
    </section>
  )
}
