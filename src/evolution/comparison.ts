import * as T from 'three'
import type { View } from './sequence'
export function applyView(camera: T.Camera, free?: View) {
  if (free) {
    camera.position.set(free[0], free[1], free[2])
    camera.rotation.set(free[4], free[3], 0, 'YXZ')
  }
  camera.updateMatrixWorld()
}
type Target = T.WebGLRenderTarget
export function comparison(
  canvas: HTMLCanvasElement,
  renderer: T.WebGLRenderer,
  size: T.Vector2,
  before: Target,
  after: Target,
  camera: T.Camera,
  pose: (time: number, view: number, free?: View) => void,
  render: (mask: number, out: Target) => void,
  resize: (width: number, height: number) => void,
  combine: (split: number) => void,
) {
  let lastLeft = '',
    lastRight = ''
  function draw(left: number, right: number, split: number, time: number, view: number, free?: View) {
    const width = Math.max(
      480,
      Math.min(1760, Math.round(canvas.clientWidth * Math.max(1.25, devicePixelRatio))),
    )
    const height = Math.round((width * 9) / 16)
    if (width !== size.x) {
      size.set(width, height)
      renderer.setSize(width, height, false)
      resize(width, height)
      lastLeft = lastRight = ''
    }
    pose(time, view, free)
    const stamp = time + ':' + view + ':' + (free?.join(',') ?? '') + ':'
    if (split > 0 && lastLeft !== stamp + left) {
      render(left, before)
      lastLeft = stamp + left
    }
    if (split < 100 && lastRight !== stamp + right) {
      render(right, after)
      lastRight = stamp + right
    }
    combine(split / 100)
  }
  // An explicit one-pixel readback waits for the GPU. Never put this stall in the playback loop.
  function measure(left: number, right: number, time: number, view: number, free?: View) {
    pose(time, view, free)
    const pixel = new Uint8Array(4)
    const sample = (mask: number, target: T.WebGLRenderTarget) => {
      const start = performance.now()
      render(mask, target)
      renderer.readRenderTargetPixels(target, 0, 0, 1, 1, pixel)
      return performance.now() - start
    }
    sample(left, before)
    sample(right, after)
    const a = [],
      b = []
    for (let i = 0; i < 3; i++) {
      a.push(sample(left, before))
      b.push(sample(right, after))
    }
    lastLeft = lastRight = ''
    renderer.setRenderTarget(null)
    const median = (v: number[]) => v.sort((x, y) => x - y)[1].toFixed(2)
    return { left: median(a), right: median(b), size: size.x + ' × ' + size.y }
  }
  return {
    currentView(): View {
      const e = new T.Euler().setFromQuaternion(camera.quaternion, 'YXZ')
      return [camera.position.x, camera.position.y, camera.position.z, e.y, e.x]
    },
    draw,
    measure,
  }
}
