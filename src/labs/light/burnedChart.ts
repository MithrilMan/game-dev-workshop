import { T, panel } from './kit'

function treasureChart() {
  const page = document.createElement('canvas')
  page.width = page.height = 1024
  const c = page.getContext('2d')!
  const ink = '#64401f'
  const stroke = (outline: Path2D, color: string, width: number) => {
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke(outline)
  }
  c.fillStyle = '#ffdc95'
  c.fillRect(0, 0, 1024, 1024)
  const coast = new Path2D(
    'M0 300Q122 270 201 326L184 414L268 444L306 583L254 631L320 716L411 719L438 858L569 816L649 945L714 992H1024V1024H0Z',
  )
  const bay = new Path2D('M530 0L610 67L730 53L771 125L848 125L833 201L935 296L1013 274L1024 443V0Z')
  for (const shape of [coast, bay]) {
    c.save()
    c.clip(shape)
    c.fillStyle = '#73a9a0'
    c.fillRect(0, 0, 1024, 1024)
    for (let i = 0; i < 470; i++) {
      const x = (i * 347) % 1024,
        y = (i * 109) % 1024
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(x + 12, y + 6, x + 24, y)
      c.strokeStyle = '#4b7879'
      c.lineWidth = 2
      c.stroke()
    }
    for (const [width, color] of [
      [63, '#397e7d'],
      [56, '#72aaa3'],
      [37, '#397e7d'],
      [30, '#a7c7af'],
      [15, '#f8e9ba'],
    ] as const)
      stroke(shape, color, width)
    c.restore()
    stroke(shape, ink, 6)
  }
  for (let i = 0; i < 10; i++) {
    c.fillStyle = '#87422438'
    c.fillRect(54 + 102 * i, 0, 3, 1024)
    c.fillRect(0, 54 + 102 * i, 1024, 3)
  }
  for (const [x, y] of [
    [276, 145],
    [310, 118],
    [353, 143],
    [401, 123],
    [368, 167],
    [131, 266],
    [166, 291],
    [205, 282],
    [711, 924],
    [761, 898],
    [820, 956],
  ]) {
    c.save()
    c.translate(x, y)
    const mountain = new Path2D('M-34 0L0 -58L32 0')
    c.fillStyle = '#c89155'
    c.fill(mountain)
    stroke(mountain, ink, 5)
    c.fillStyle = ink
    c.fill(new Path2D('M0 -58L32 0L3 -11Z'))
    c.restore()
  }
  for (const [x, y] of [
    [946, 397],
    [897, 421],
    [956, 456],
    [930, 496],
    [483, 914],
    [525, 898],
    [568, 896],
    [501, 959],
    [552, 955],
  ]) {
    c.save()
    c.translate(x, y)
    c.fillStyle = '#396151'
    c.fillRect(-3, -8, 6, 24)
    c.fill(new Path2D('M0 -49L-15 -28H-9L-23 -1H22L8 -29H15Z'))
    c.restore()
  }
  c.save()
  c.translate(143, 141)
  for (const r of [69, 79]) {
    c.beginPath()
    c.arc(0, 0, r, 0, Math.PI * 2)
    c.strokeStyle = ink
    c.lineWidth = 4
    c.stroke()
  }
  for (let i = 0; i < 8; i++) {
    c.fillStyle = ink
    c.fill(new Path2D('M-19 -22L0 -103V0Z'))
    c.fillStyle = '#fbebc0'
    c.fill(new Path2D('M19 -22L0 -103V0Z'))
    c.rotate(Math.PI / 4)
  }
  c.restore()
  c.lineCap = 'round'
  c.setLineDash([12, 23])
  stroke(
    new Path2D('M81 254C114 53 626 339 551 138S431 494 637 521S885 542 891 676Q904 743 814 745'),
    '#944222',
    9,
  )
  c.setLineDash([])
  const mark = new Path2D('M784 704L846 782M774 774L853 711')
  stroke(mark, '#fff3b1', 33)
  stroke(mark, '#bf1e12', 21)
  for (const inset of [14, 29]) {
    c.strokeStyle = ink
    c.lineWidth = inset === 14 ? 8 : 3
    c.strokeRect(inset, inset, 1024 - 2 * inset, 1024 - 2 * inset)
  }
  const map = new T.CanvasTexture(page)
  map.colorSpace = T.SRGBColorSpace
  return map
}

export function burnedChart(root: T.Group) {
  const map = { value: treasureChart() }
  const sheets = [-1, 1].map((side) => {
    const sheet = panel(
      { root, a: 0, b: 9 },
      `
     vec2 cm=30.*(st-.5);
     float n=noise(cm*b/20.+vec2(4.21,17.55))*2.-1.;
     float d=length(cm)-10.-.04*a*n;
     float grain=noise(cm*9.);
     float soot=noise(cm*2.);
     vec3 page=texture2D(chart,st).rgb;
     page*=.68+.21*grain+.11*soot;
     page*=.82+.18*smoothstep(0.,2.,15.-max(abs(cm.x),abs(cm.y)));
     float feather=clamp(.5*fwidth(d),.012,.26);
     // Keep the char and the embers on the paper side of the same cut.
     float scorch=smoothstep(.03,1.08+soot*.6,d);
     vec3 carbon=mix(vec3(.055,.016,.009),page,scorch);
     float glow=(.29+1.3*soot)*exp(-max(0.,d)*4.7);
     vec3 ember=vec3(1.,.108,.008)+vec3(1.,.64,.15)*exp(-max(0.,d)*13.)*grain;
     rgb=mix(vec3(.007,.005,.012),carbon+glow*ember,smoothstep(-feather,feather,d));
   `,
      'uniform sampler2D chart;',
      { chart: map },
    )
    sheet.position.x = side * 1.63
    sheet.scale.set(3.12 / 6.4, 3.12 / 3.2, 1)
    return sheet.material.uniforms
  })
  return (a: number, b: number) => {
    sheets[1].a.value = a
    sheets[1].b.value = b
    const gap = a * 0.04
    return a === 0
      ? 'Both cuts · 10 cm radius'
      : 'Right · Cut stays between ' + (10 - gap).toFixed(2) + ' and ' + (10 + gap).toFixed(2) + ' cm'
  }
}
