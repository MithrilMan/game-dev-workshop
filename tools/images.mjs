import sharp from 'sharp'
for (const name of ['base', 'near', 'far', 'focus', 'front', 'back']) {
  for (const width of [1000, 2200]) {
    const source = sharp('.work/scene-' + name + '.png')
    await source
      .resize(width)
      .webp({ quality: 87 })
      .toFile('public/art/' + name + '-' + width + '.webp')
  }
}
