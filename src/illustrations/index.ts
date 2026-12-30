import {eyeline} from './eyeline'
import { towerPlates } from './tower'
import { audioPlates } from './audio'
import { art } from './art'
import { materials } from './materials'
import { terrainPlates } from './terrain'
import { lighting } from './lighting'
import { motion } from './motion'
import { camera } from './camera'
import { rendering } from './rendering'
import type { Plates } from './ink'
export const plates: Plates = {
  294:eyeline,
  ...art,
  ...materials,
  ...terrainPlates,
  ...lighting,
  ...motion,
  ...camera,
  ...rendering,
  ...audioPlates,
  ...towerPlates,
}
export const illustrated = Object.keys(plates).map(Number)
export function drawing(id: number, right: boolean, value = 76) {
  // Round subpixel coordinates in the authored vector paths before static rendering.
  return plates[id]
    .draw(right, value / 100)
    .replace(/-?\d+\.\d{4,}/g, (v) => String(Number(Number(v).toFixed(2))))
}
