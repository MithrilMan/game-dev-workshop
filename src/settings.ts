import { useEffect, useRef, useState } from 'react'
type Range = readonly [number, number, number]
type Partner = { key: string; ranges: Range[] }

function read(hash: URLSearchParams, key: string, ranges: Range[]) {
  if (!hash.has(key)) return ranges.map(([, , v]) => v)
  const raw = hash.get(key)!.split(',')
  if (raw.length !== ranges.length || hash.getAll(key).length !== 1) return
  const values = raw.map(Number)
  if (
    values.every(
      (v, i) => raw[i].trim() !== '' && Number.isInteger(v) && v >= ranges[i][0] && v <= ranges[i][1],
    )
  )
    return values
}

// Only named, bounded numeric values are ever imported from or exported to a link.
export function useSettings(key: string, ranges: Range[], partner?: Partner) {
  const defaults = ranges.map(([, , v]) => v)
  const [values, set] = useState(defaults)
  const initial = useRef({ ranges, partner })
  useEffect(() => {
    function restore() {
      const hash = new URLSearchParams(location.hash.slice(1))
      const { ranges, partner } = initial.current
      // A shared study omits groups at their defaults. Accept or reject the pair together.
      if (partner && (hash.has(key) || hash.has(partner.key))) {
        if (!read(hash, partner.key, partner.ranges)) return
      } else if (
        !hash.has(key) &&
        location.hash &&
        !['lab', 'surface', 'diagram', 'scene'].some((k) => hash.has(k))
      )
        return
      const next = read(hash, key, ranges)
      if (next) set(next)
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
