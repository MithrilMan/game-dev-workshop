import { useEffect, useRef, useState } from 'react'
import type { Rendered } from './render'
import type { Solo } from './tracks'

export function useTransport() {
  const owner = useRef<{ ctx: AudioContext; gain: GainNode; source?: AudioBufferSourceNode } | undefined>(
    undefined,
  )
  const token = useRef(0)
  const [volume, level] = useState(55),
    [muted, mute] = useState(false)
  const [playing, setPlaying] = useState(false),
    [error, setError] = useState(false)
  const [ms, setMs] = useState(-1)
  function stop() {
    token.current++
    const audio = owner.current
    if (audio?.source) {
      audio.source.onended = null
      audio.source.stop()
      audio.source.disconnect()
      audio.source = undefined
    }
    setMs(-1)
    setPlaying(false)
  }
  useEffect(() => {
    const leave = () => stop()
    window.addEventListener('pagehide', leave)
    return () => {
      window.removeEventListener('pagehide', leave)
      token.current++
      void owner.current?.ctx.close()
      owner.current = undefined
    }
  }, [])
  useEffect(() => {
    const audio = owner.current
    if (audio) audio.gain.gain.setTargetAtTime(muted ? 0 : volume / 100, audio.ctx.currentTime, 0.005)
  }, [muted, volume])
  async function play(result: Rendered, solo: Solo) {
    stop()
    const current = token.current
    setError(false)
    try {
      if (!owner.current) {
        const ctx = new AudioContext(),
          gain = ctx.createGain()
        gain.gain.value = muted ? 0 : volume / 100
        gain.connect(ctx.destination)
        owner.current = { ctx, gain }
      }
      const audio = owner.current
      await audio.ctx.resume()
      if (token.current !== current) return
      const source = audio.ctx.createBufferSource()
      source.buffer = result.listen(solo)
      source.connect(audio.gain)
      audio.source = source
      const origin = audio.ctx.currentTime + 0.035
      source.onended = () => {
        if (current === token.current) stop()
      }
      source.start(origin)
      setPlaying(true)
      function tick() {
        if (current !== token.current) return
        setMs(Math.floor((audio.ctx.currentTime - origin) * 1000))
        requestAnimationFrame(tick)
      }
      tick()
    } catch {
      if (current === token.current) {
        stop()
        setError(true)
      }
    }
  }
  return { volume, level, muted, mute, play, stop, playing, ms, error }
}
