import { sample, mixer, type Solo } from './tracks'
import { boundary, rate, frame, target, db } from './timing'
import { renderTower } from './towerRender'
export type Rendered = { listen: (mode: Solo) => AudioBuffer; measurement: string; levels?: string[][] }
export function renderAudio(id: number, time: number, amount: number): Promise<Rendered> {
  return id === 290 || id === 291 ? renderGate(id === 291, time, amount) : renderTower(id, time, amount)
}
// Retain the three rendered tracks so solo, measurement and playback use the same samples.
export async function renderGate(music: boolean, time: number, amount: number) {
  const ctx = new OfflineAudioContext(3, frame(music ? 6000 : 1600), rate)
  const [bed, latch, hit] = await Promise.all(
    (music ? ['pulse', 'latch', 'reply'] : ['motor', 'latch', 'slam']).map((n) => sample(ctx, n)),
  )
  const stems = ctx.createChannelMerger(3)
  stems.connect(ctx.destination)
  function add(buffer: AudioBuffer, track: number, ms: number, level = 1) {
    const source = ctx.createBufferSource(),
      gain = ctx.createGain()
    gain.gain.value = level
    source.buffer = buffer
    source.connect(gain).connect(stems, 0, track)
    source.start(ms / 1000)
    return gain.gain
  }
  const start = music ? boundary(time, amount) : 1000
  if (music) {
    for (let beat = 0; beat < 12; beat++) add(bed, 0, beat * 500, beat % 4 === 0 ? 1 : 0.54)
    add(latch, 1, time)
  } else {
    const gain = add(bed, 0, 0)
    gain.setValueAtTime(1, time / 1000)
    gain.linearRampToValueAtTime(target(amount), (time + 20) / 1000)
    gain.setValueAtTime(target(amount), (time + 120) / 1000)
    gain.linearRampToValueAtTime(1, (time + 240) / 1000)
    add(latch, 1, 500)
    add(latch, 1, 550)
  }
  add(hit, 2, start)
  const tracks = await ctx.startRendering()
  const data = [0, 1, 2].map((n) => tracks.getChannelData(n))
  const first = data[2].findIndex((x) => x !== 0)
  const source = hit.getChannelData(0)
  const aligned =
    source[0] !== 0 && first === frame(start) && source.every((v, i) => v === data[2][first + i])
  function rms(track: Float32Array) {
    let sum = 0
    for (let i = frame(500); i < frame(580); i++) sum += track[i] ** 2
    return db(Math.sqrt(sum / frame(80)))
  }
  const clicks = music ? 0 : rms(data[1]),
    motor = music ? 0 : rms(data[0]),
    lift = music ? 0 : rms(bed.getChannelData(0)) - motor

  return {
    listen: mixer(ctx, tracks),
    measurement: music
      ? first.toLocaleString('en-US') +
        ' frames from start' +
        (aligned ? ' · source matched' : ' · check onset')
      : 'click/motor ratio ' +
        (clicks - motor).toFixed(1) +
        ' dB · gain over dry mix +' +
        lift.toFixed(1) +
        ' dB',
    levels: music
      ? undefined
      : [
          ['Click RMS · measured', clicks.toFixed(1) + ' dBFS'],
          ['Motor RMS · measured', motor.toFixed(1) + ' dBFS'],
        ],
  }
}
