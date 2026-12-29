import type { View } from '../temple/experiments'

export type Cue = [label: string, values: number[], view?: View]
export type Checkpoint = [question: string, correct: string, distractor: string, reason: string]
export type Lesson = {
  id: number
  question: string
  explanation: string
  application: string
  cues: Cue[]
  check: Checkpoint
  source: string
}
export function lesson(
  id: number,
  question: string,
  explanation: string,
  application: string,
  cues: Cue[],
  check: Checkpoint,
  source: string,
): Lesson {
  return { id, question, explanation, application, cues, check, source }
}
