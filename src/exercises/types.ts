import type { ReactNode } from 'react'
import type { Parameter } from '../demos'
export type ExerciseSpec = { title: string; hint: string; method: string; params: Parameter[] }
export type ExerciseProps = {
  controls: ReactNode[]
  values: number[]
  update: (i: number, v: number) => void
  reset: () => void
}
