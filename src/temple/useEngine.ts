import { useEffect, useRef, useState } from 'react'
import { base } from '../catalog'
import type { Setup } from './experiments'
import type { Engine } from './renderer'

export function useEngine(setup: Setup, playing: boolean, streetOnly: boolean) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | null>(null)
  const [stats, setStats] = useState<ReturnType<Engine['draw']>>()
  const [failed, fail] = useState(false)
  const state = useRef({ setup, playing })
  const invalidate = useRef(() => {})
  useEffect(() => {
    state.current = { setup, playing }
    invalidate.current()
  }, [setup, playing])
  useEffect(() => {
    const el = canvas.current!
    let gone = false,
      frame = 0,
      last = 0,
      time = 1,
      visible = true
    function request() {
      if (!frame && !gone && engine.current && visible && !document.hidden)
        frame = requestAnimationFrame(render)
    }
    function render(now: number) {
      frame = 0
      if (!engine.current || gone || document.hidden || !visible) return
      const { setup: options, playing: play } = state.current
      const animate = play && options.key === 'sparks'
      if (animate && last) time += Math.min(0.08, (now - last) / 1000)
      last = animate ? now : 0
      try {
        const info = engine.current.draw(options, time)
        setStats((prev) =>
          prev &&
          prev.w === info.w &&
          prev.h === info.h &&
          prev.live === info.live &&
          prev.center === info.center &&
          prev.triangles === info.triangles
            ? prev
            : info,
        )
        if (animate) request()
      } catch (error) {
        lost()
        console.error(error)
      }
    }
    function lost() {
      fail(true)
      gone = true
    }
    const resize = new ResizeObserver(request)
    const observer = new IntersectionObserver((entries) => {
      // A layout change can queue both an exit and a re-entry for this canvas.
      visible = entries[entries.length - 1].isIntersecting
      request()
    })
    resize.observe(el)
    observer.observe(el)
    invalidate.current = request
    document.addEventListener('visibilitychange', request)
    el.addEventListener('webglcontextlost', lost)
    import('./renderer')
      .then(async ({ createRenderer }) => {
        // A studio lesson selected by the URL may have replaced the default scene during import.
        if (gone) return
        const instance = await createRenderer(el, streetOnly ? undefined : base + '/art/temple.glb')
        if (gone) {
          instance.dispose()
          return
        }
        engine.current = instance
        request()
      })
      .catch((error) => {
        if (!gone) {
          console.warn(error)
          lost()
        }
      })
    return () => {
      gone = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      el.removeEventListener('webglcontextlost', lost)
      document.removeEventListener('visibilitychange', request)
      engine.current?.dispose()
      engine.current = null
    }
  }, [streetOnly])
  return { canvas, engine, stats, failed }
}
