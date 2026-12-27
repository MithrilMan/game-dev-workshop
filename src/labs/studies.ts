import { lessons } from './registry'
import { scenes } from '../worlds/lessons'
import { surfaces } from '../surfaces'
import { findExperiment } from '../temple/experiments'
import type { Lesson } from './contract'

type Study = Lesson & { linkKey: 'scene' | 'surface' | 'model' }

export function compactStudy(id: number): Study | undefined {
  if (scenes[id]) return { ...scenes[id], linkKey: 'scene' }
  const material = surfaces[id]
  if (material)
    return {
      linkKey: 'surface',
      controls: [
        [material.label, 0, 100, 80, '%'],
        ['Light angle', -180, 180, -50, '°'],
      ],
      observation: material.observation,
      method:
        material.method ??
        'Both pieces share a rotating room and key light. The left stays at minimum while the right follows the material control.',
    }
  if (lessons[id]) return { ...lessons[id], linkKey: 'model' }
}

// A temple pass can retain an independent, secondary exercise.
export function primaryStudy(id: number) {
  return findExperiment(id) ? undefined : compactStudy(id)
}
