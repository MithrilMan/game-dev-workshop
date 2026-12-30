import { base } from './catalog'
import { useSettings } from './settings'
import { RotateCcw } from 'lucide-react'
import { plates, drawing } from './illustrations'
import { PbrDiagram } from './illustrations/PbrDiagram'
export { illustrated } from './illustrations'

export function Diagram({ id }: { id: number }) {
  if (id === 33) return <PbrDiagram />
  return <PairedDiagram id={id} />
}

function PairedDiagram({ id }: { id: number }) {
  const plate = plates[id]
  const {
    values: [value],
    update,
    reset,
    share,
  } = useSettings('diagram', [[0, 100, plate?.initial ?? 76]])
  if (!plate) return null
  const readout = plate.readout?.(value / 100) ?? value + '%'
  return (
    <figure className="diagram" data-setting={plate.control ? share : undefined} aria-label={plate.caption}>
      <Shade />
      <figcaption>{plate.caption}</figcaption>
      <section>
        {plate.labels.map((label, i) => (
          <div key={i}>
            {label}
            <svg viewBox="0 0 240 140" aria-hidden="true">
              {plate.studyBackdrop && (
                <image
                  href={base + '/studies/' + id + '.webp'}
                  width="240"
                  height="140"
                  preserveAspectRatio="xMidYMid slice"
                />
              )}
              <g dangerouslySetInnerHTML={{ __html: drawing(id, !!i, value) }} />
            </svg>
          </div>
        ))}
      </section>
      {plate.control && (
        <div className="controls">
          <label className="control">
            {plate.control}
            <input
              aria-label={plate.control}
              aria-valuetext={readout}
              type="range"
              min="0"
              max="100"
              value={value}
              style={{ '--level': value + '%' } as React.CSSProperties}
              onChange={(e) => update(0, +e.target.value)}
            />
            <output>{readout}</output>
          </label>
          <button aria-label="Reset illustration" className="icon reset" onClick={reset}>
            <RotateCcw />
          </button>
        </div>
      )}
    </figure>
  )
}
export function Shade() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
      <defs>
        <radialGradient id="shade" cx=".35" cy=".28" r=".74">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".14" />
          <stop offset=".44" stopColor="#100e35" stopOpacity=".06" />
          <stop offset="1" stopColor="#0d0e25" stopOpacity=".81" />
        </radialGradient>
      </defs>
    </svg>
  )
}
