import type { Cue, Checkpoint } from '../learn/curriculum'
export type Exercise = [reference: Cue, change: Cue, watch: string, ...check: Checkpoint]
