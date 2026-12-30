import sources from '../content/sources.json'
import type { Term } from './catalog'

export const readings = (t: Term) => sources.filter((s) => s.terms.includes(t.id))
