import { pic } from './ink'

// Side view of the same pier. Move the lens along the line from her eye to the key.
export const eyeline = pic(
  'At eye level',
  'Close to the boards',
  'The dotted line shows where she’s looking. The blue fan shows how much of the pier fits in the shot. As you move the camera toward the key, less of the pier fits around it.',
  (close) => {
    const x = close ? 141 : 60
    const y = close ? 86 : 32
    return `
    <rect width="240" height="140" fill="#192d47"/>
    <path d="M0 81H66V71L80 66L94 71V78H100V60H104V74H127V68H133V78H198V62L216 52L234 62V74H240V91H0Z" fill="#233e56"/>
    <path d="M215 75V24M199 37L215 23L240 50M213 47L238 74M199 37V55" fill="none" stroke="#375266" stroke-width="2"/>
    <rect y="85" width="240" height="25" fill="#214358"/>
    <path d="M65 90H116M73 94H96M201 91H240M4 98H66M183 101H224" stroke="#365d71"/>
    <path d="M13 109L19 72H44L52 106L65 109H39L33 86L25 106L35 109Z" fill="#0c1525"/>
    <path d="M13 80Q7 67 19 41L37 32Q53 48 48 59L45 80Z" fill="#d8842e"/>
    <path d="M20 70L24 45L33 45L37 69Q29 88 20 70" fill="#ffb745"/>
    <path d="M28 34L34 16L56 22L57 34L60 39L55 39L50 44L40 40L38 44Z" fill="#f3bd93"/>
    <path d="M17 37Q8 23 25 16L42 11L52 25L37 33Z" fill="#101825"/>
    <path d="M23 15Q37 1 54 11Q69 16 62 25L70 32L53 27L24 20Z" fill="#426486" stroke="#112134" stroke-width="2"/>
    <path d="M13 48L11 28L38 35L46 48L29 42Z" fill="#ffb745"/>
    <circle cx="53" cy="30" r="2" fill="#161c27"/>
    <rect y="110" width="240" height="30" fill="#563836"/>
    <path d="M0 112H240" stroke="#bd8652" stroke-width="4"/>
    <path d="M18 115V140M71 115V140M124 115V140M177 115V140M230 115V140" stroke="#301f27" stroke-width="2"/>
    <path d="M${x} ${y}L${close ? 160 : 120} 110H${close ? 191 : 239}Z" fill="#55cee6" fill-opacity=".29" stroke="#78e6ff" stroke-width="1.25"/>
    <path d="M55 30L172 107" stroke="white" stroke-dasharray="3 3" stroke-width="1.7"/>
    <path d="M166 104L153 103L150 109L163 106Z" fill="#fa6348"/>
    <g fill="none" stroke="#ffca64" stroke-width="3"><circle cx="168" cy="104" r="5"/><path d="M173 104H188M181 104V109M186 104V109"/></g>
    <g transform="translate(${x} ${y}) rotate(34)" fill="#b3f4ff" stroke="#0a222e" stroke-width="1">
     <rect x="-2" y="-6" width="14" height="12" rx="2"/><path d="M12 -2L18 -6V6L12 2Z"/>
    </g>
    <path d="M${x + 8} ${y - 3}l10 -12h5" fill="none" stroke="#b3f4ff"/>
    <g font-size="12" font-weight="600">
     <text x="${x + 26}" y="${y - 11}" fill="#b3f4ff">Camera</text>
     <text x="177" y="130" text-anchor="middle" fill="#ffda94">Key</text>
    </g>`
  },
)
