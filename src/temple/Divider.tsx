import { ChevronsLeftRight } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'

export function Divider({
  value,
  move,
  labels,
}: {
  value: number
  move: (n: number) => void
  labels: string
}) {
  const start = useRef<{ x: number; value: number; width: number } | null>(null)
  function drag(e: PointerEvent<HTMLInputElement>) {
    const origin = start.current
    if (!origin || !e.isPrimary || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    move(Math.round(Math.min(100, Math.max(0, origin.value + ((e.clientX - origin.x) * 100) / origin.width))))
  }
  const offset = 'clamp(calc(23px - ' + value + 'cqw), 0px, calc(' + (100 - value) + 'cqw - 23px))'
  const [left, right] = labels.split(' / ')
  return (
    <div className="splitRail" style={{ left: value + '%' }}>
      <input
        type="range"
        className="splitInput"
        style={{ left: 'calc(' + offset + ' - 25px)' }}
        min="0"
        max="100"
        value={value}
        aria-label="Comparison divider"
        aria-valuetext={value + '% ' + left + ', ' + (100 - value) + '% ' + right}
        onChange={(e) => move(e.target.valueAsNumber)}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          e.preventDefault()
          const input = e.currentTarget
          input.focus({ preventScroll: true })
          input.setPointerCapture(e.pointerId)
          start.current = { x: e.clientX, value, width: input.parentElement!.parentElement!.clientWidth }
        }}
        onPointerMove={drag}
        onPointerUp={(e) => {
          drag(e)
          start.current = null
        }}
        onLostPointerCapture={() => {
          start.current = null
        }}
        onPointerCancel={() => {
          start.current = null
        }}
      />
      <span aria-hidden="true" className="splitKnob" style={{ left: offset }}>
        <ChevronsLeftRight />
      </span>
    </div>
  )
}
