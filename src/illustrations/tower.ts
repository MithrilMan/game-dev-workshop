import { pic, loop, O, W, C, P, S } from './ink'
function label(x: number, y: number, text: string, color = W) {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="600" fill="${color}">${text}</text>`
}
const back = '<rect width="240" height="140" fill="#111a2b"/>'
export const towerPlates = {
  292: pic(
    'A · Reject new',
    'B · Steal lowest',
    'Two slots at the bell request. Read before and after from left to right. The winch keeps slot 1. Only the occupant of slot 2 can change.',
    (steal) => {
      let svg = back + label(76, 19, 'Before') + label(189, 19, 'After')
      for (let i = 0; i < 2; i++) {
        const y = 29 + i * 38
        svg +=
          label(13, y + 20, String(i + 1)) +
          `<path d="M118 ${y + 15}h18m-6 -5l6 5-6 5" stroke="${S}" fill="none"/>`
        for (let j = 0; j < 2; j++) {
          const x = 76 + j * 113
          const bell = i && j && steal
          svg +=
            `<rect x="${x - 41}" y="${y}" width="82" height="30" rx="4" fill="${bell ? O : C}"/>` +
            label(x, y + 20, bell ? 'Bell' : i ? 'Ratchet' : 'Winch', '#112135')
        }
      }
      return (
        svg +
        label(120, 121, steal ? 'Ratchet stops · bell starts' : 'Bell rejected · no playback', steal ? O : P)
      )
    },
  ),
  293: pic(
    'A · Keep position',
    'B · Restart',
    'Count the strings from bar two. The drum returns on beat 3 in both panels. Compare the numbered drum strokes with the beat above. The first stroke is the strong one.',
    (restart) => {
      return (
        back +
        label(106, 17, 'Bar 2') +
        label(192, 17, 'Bar 3') +
        '<path stroke="' +
        S +
        '" d="M149 21V102"/>' +
        label(34, 45, 'Strings', C) +
        label(34, 87, 'Drum', O) +
        loop(8, (i) => {
          const x = 75 + i * 21,
            drum = i < 2 ? 0 : 1 + ((restart ? i - 2 : i) % 4)
          return [1 + (i % 4), drum]
            .map((n, j) => {
              const y = 41 + j * 42,
                color = j ? O : C
              return (
                (n === 1
                  ? `<rect x="${x - 10}" y="${y - 15}" width="20" height="30" rx="4" fill="${color}"/>`
                  : '') + label(x, y + 4, n ? String(n) : '–', n === 1 ? '#111a2b' : color)
              )
            })
            .join('')
        }) +
        label(120, 123, restart ? 'Deep hit on beat 3' : 'Deep hit on beat 1', O)
      )
    },
  ),
}
