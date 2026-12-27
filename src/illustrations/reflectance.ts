// White studio lights on an orthographic unit sphere. Integrate both materials
// together so every displayed contribution uses exactly the same samples.
function lamp(azimuth: number, elevation: number, power: number) {
  const u = (azimuth * Math.PI) / 180
  const v = (elevation * Math.PI) / 180
  const lx = Math.sin(u) * Math.cos(v)
  const ly = Math.sin(v)
  const lz = Math.cos(u) * Math.cos(v)
  const h = Math.sqrt(2 + 2 * lz)
  return { lx, ly, lz, hx: lx / h, hy: ly / h, hz: h / 2, fresnel: (1 - h / 2) ** 5, power }
}

function studio(angle: number) {
  const lights = []
  for (let i = -3; i <= 3; i++)
    for (let j = -2; j <= 2; j++) lights.push(lamp(angle + i * 6, 32 + j * 5, 3.8 / 35))
  for (let j = -4; j <= 4; j++) {
    lights.push(lamp(122, 7 + j * 7, 1.3 / 9), lamp(-119, j * 6, 0.65 / 9))
  }
  lights.push(lamp(18, -56, 0.24))
  return lights
}

const baseColor = [237, 148, 84].map((c) => ((c / 255 + 0.055) / 1.055) ** 2.4)

function display(linear: number) {
  const v = linear / (1 + linear)
  return 255 * (v < 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
}

export function prepareSpheres(canvases: HTMLCanvasElement[]) {
  const contexts = canvases.map((c) => c.getContext('2d'))
  if (contexts.some((c) => !c)) return
  const size = canvases[0].width
  const images = contexts.map(() => new ImageData(size, size))
  const [body, gloss, paint, , mirror, metal] = images.map((image) => image.data)
  const radius = size / 2 - 1
  const pixels: { index: number; nx: number; ny: number; nz: number }[] = []
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x + 0.5 - size / 2) / radius
      const ny = (size / 2 - y - 0.5) / radius
      const r2 = nx * nx + ny * ny
      if (r2 >= 1) continue
      const index = 4 * (y * size + x)
      const alpha = Math.min(1, (1 - Math.sqrt(r2)) * radius) * 255
      for (const image of images) image.data[index + 3] = alpha
      pixels.push({ index, nx, ny, nz: Math.sqrt(1 - r2) })
    }
  }
  // The conductor has no diffuse term in the opaque metalness workflow.
  contexts[3]!.putImageData(images[3], 0, 0)
  return (angle: number, roughness: number) => {
    const lights = studio(angle)
    const a2 = roughness ** 4
    for (const { index, nx, ny, nz } of pixels) {
      const gv = Math.sqrt(a2 + (1 - a2) * nz * nz)
      let diffuse = 0,
        specular = 0,
        grazing = 0
      for (const l of lights) {
        const nl = nx * l.lx + ny * l.ly + nz * l.lz
        if (nl <= 0) continue
        const nh = nx * l.hx + ny * l.hy + nz * l.hz
        // GGX distribution, height-correlated Smith visibility, Schlick Fresnel.
        const distribution = a2 / (Math.PI * (nh * nh * (a2 - 1) + 1) ** 2)
        const visibility = 0.5 / (nl * gv + nz * Math.sqrt(a2 + (1 - a2) * nl * nl))
        const reflected = nl * l.power * distribution * visibility
        specular += reflected * (1 - l.fresnel)
        grazing += reflected * l.fresnel
        diffuse += (nl * l.power * 0.96 * (1 - l.fresnel)) / Math.PI
      }
      const highlight = 0.04 * specular + grazing
      for (let k = 0; k < 3; k++) {
        const j = index + k
        const scattered = baseColor[k] * diffuse
        body[j] = display(scattered)
        gloss[j] = display(highlight)
        paint[j] = display(scattered + highlight)
        mirror[j] = metal[j] = display(baseColor[k] * specular + grazing)
      }
    }
    contexts.forEach((context, i) => {
      if (i !== 3) context!.putImageData(images[i], 0, 0)
    })
  }
}
