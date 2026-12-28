import type { SetPiece } from './stage'
const locations: Record<string, () => Promise<SetPiece>> = {
  forest: () => import('./forest').then((m) => m.forest),
  temple: () => import('./temple').then((m) => m.temple),
  neon: () => import('./neon').then((m) => m.neon),
  coast: () => import('./coast').then((m) => m.coast),
  dragon: () => import('./dragon').then((m) => m.dragon),
  tactical: () => import('./tactical').then((m) => m.tactical),
}
export async function createScene(canvas: HTMLCanvasElement, key: string) {
  if (key === 'harbor') return (await import('./renderer')).createHarbor(canvas)
  const [{ createStage }, definition] = await Promise.all([import('./stage'), locations[key]()])
  return createStage(canvas, definition)
}
