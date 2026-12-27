import { useEffect, useRef, useState } from 'react'
type Range = readonly [number, number, number]
// Only named, bounded numeric values are ever imported from or exported to a link.
export function useSettings(key: string, ranges: Range[]) {
  const defaults = ranges.map(([, , v]) => v)
  const [values, set] = useState(defaults)
  const initial = useRef(ranges)
  useEffect(() => {
    function restore() {
      const hash = new URLSearchParams(location.hash.slice(1))
      const incoming = hash.get(key)?.split(',')
      if (!incoming) {
        if (!location.hash || ['lab', 'surface', 'diagram', 'scene'].some((k) => hash.has(k)))
          set(initial.current.map(([, , v]) => v))
        return
      }
      if (incoming.length !== initial.current.length) return
      const next = incoming.map(Number)
      if (
        next.every(
          (v, i) =>
            incoming[i].trim() !== '' &&
            Number.isInteger(v) &&
            v >= initial.current[i][0] &&
            v <= initial.current[i][1],
        )
      )
        set(next)
    }
    if (location.hash) restore()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [key])
  return {
    values,
    update: (i: number, v: number) => set((old) => old.map((n, j) => (i === j ? v : n))),
    reset: () => set(defaults),
    share: values.every((v, i) => v === defaults[i]) ? undefined : key + '=' + values.join(','),
  }
}
export function settingsHash() {
  const pairs = Array.from(
    document.querySelectorAll<HTMLElement>('[data-setting]'),
    (el) => el.dataset.setting,
  ).filter(Boolean)
  return pairs.length ? '#' + pairs.join('&') : ''
}
