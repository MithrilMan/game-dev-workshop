import { allocate, duration, pattern } from './towerPlan'
import { frame, rate } from './timing'
import { sample, mixer } from './tracks'

async function concurrency(limit: number, steal: number) {
  const plan = allocate(limit, steal)
  const ctx = new OfflineAudioContext(3, frame(duration), rate)
  const [winch, tick, bell] = await Promise.all(['motor', 'latch', 'bell'].map((name) => sample(ctx, name)))
  const ratchet = ctx.createBuffer(1, frame(125), rate)
  ratchet.copyToChannel(tick.getChannelData(0), 0)
  const inputs = [winch, ratchet, bell]
  const bus = ctx.createChannelMerger(3)
  bus.connect(ctx.destination)
  plan.forEach(({ start, until, slot }, n) => {
    if (slot < 0) return
    const voice = ctx.createBufferSource(),
      gain = ctx.createGain()
    voice.buffer = inputs[n]
    voice.loop = n === 1
    const level = [0.64, 0.86, 1][n]
    gain.gain.value = level
    if (until < duration) {
      gain.gain.setValueAtTime(level, (until - 4) / 1000)
      gain.gain.linearRampToValueAtTime(0, until / 1000)
    }
    voice.connect(gain).connect(bus, 0, n)
    voice.start(start / 1000)
    voice.stop(until / 1000)
  })
  const output = await ctx.startRendering()
  const first = output.getChannelData(2).findIndex((v) => v !== 0)
  return {
    listen: mixer(ctx, output),
    measurement:
      first < 0
        ? 'Bell track silent · all samples zero'
        : 'Bell onset · frame ' + first.toLocaleString('en-US') + ' (' + first / 48 + ' ms)',
  }
}
async function layering(gap: number, restart: number) {
  const { entry } = pattern(gap, restart)
  const ctx = new OfflineAudioContext(3, frame(6000), rate)
  const [pluck, drum] = await Promise.all(['pulse', 'drums'].map((name) => sample(ctx, name)))
  const bus = ctx.createChannelMerger(3)
  bus.connect(ctx.destination)
  for (let i = 0; i < 12; i++) {
    const note = ctx.createBufferSource(),
      gain = ctx.createGain()
    note.buffer = pluck
    gain.gain.value = i % 4 === 0 ? 1 : 0.52
    note.connect(gain).connect(bus, 0, 0)
    note.start(i / 2)
  }
  function loop(start: number) {
    const part = ctx.createBufferSource(),
      level = ctx.createGain()
    part.buffer = drum
    part.loop = true
    part.connect(level).connect(bus, 0, 1)
    part.start(start)
    return { part, level }
  }
  const first = loop(0)
  if (restart) {
    first.part.stop(2)
    loop(entry / 2)
  } else {
    first.level.gain.setValueAtTime(0, 2)
    first.level.gain.setValueAtTime(1, entry / 2)
  }
  const output = await ctx.startRendering()
  const percussion = output.getChannelData(1)
  // The center hit is the only stroke peaking above 0.4. Measure its beat from rendered PCM.
  const peakBeat = Array.from({ length: 12 }, (_, i) =>
    percussion.subarray(i * 24000, (i + 1) * 24000).some((v) => Math.abs(v) > 0.4),
  )
  const accent = peakBeat.findIndex((v, i) => v && i >= entry)
  return {
    listen: mixer(ctx, output),
    measurement:
      accent < 0
        ? 'No deep hit detected'
        : 'First deep hit after return · ' + accent / 2 + ' s · beat ' + (1 + (accent % 4)),
  }
}
export function renderTower(id: number, setting: number, rule: number) {
  return id === 292 ? concurrency(setting, rule) : layering(setting, rule)
}
