export const alarmTime = 800
export const duration = 1600
const calls = [
  { name: 'Winch', start: 0, priority: 2 },
  { name: 'Ratchet', start: 250, priority: 1 },
  { name: 'Bell', start: alarmTime, priority: 3 },
]
export function allocate(limit: number, steal: number) {
  const slots = Array<number>(limit).fill(-1)
  const voices = calls.map((call) => ({ ...call, slot: -1, until: duration, replaced: '' }))
  voices.forEach((voice, i) => {
    let slot = slots.indexOf(-1)
    if (slot < 0 && steal) {
      const lowest = slots.reduce((a, b) => (voices[a].priority < voices[b].priority ? a : b))
      const victim = voices[lowest]
      if (victim.priority < voice.priority) {
        slot = victim.slot
        victim.until = voice.start
        voice.replaced = victim.name
      }
    }
    if (slot < 0) return
    voice.slot = slot
    slots[slot] = i
  })
  return voices
}
export function pattern(gap: number, restart: number) {
  const entry = 4 + gap
  const strokes = Array.from({ length: 12 }, (_, i) =>
    i >= 4 && i < entry ? 0 : 1 + ((restart && i >= entry ? i - entry : i) % 4),
  )
  return { entry, strokes, accent: strokes.indexOf(1, entry) }
}
