import { readings } from '../src/readings'
import { hints } from './preload'
import { publishWorker } from './offline'
import { coverage } from '../src/coverage'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { App, screen } from '../src/App'
import { exportCatalog } from './metadata'
import { plates, drawing } from '../src/illustrations'
import assert from 'node:assert/strict'
import { page, routes, savedPath, base as prefix, home, redirects, entries } from '../src/catalog'
import { demos } from '../src/demos'
import { illustrated } from '../src/Diagram'

const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : ''
const base = origin + prefix
for (const entry of entries) {
  const { id, title } = entry
  assert.ok(coverage(entry).embedded, 'Missing inline example: ' + title)
  assert.ok(demos[id] || plates[id], title)
  assert.ok(entry.chapters.length, title + ' needs an expanded lesson')
  assert.ok(readings(entry).length, title + ' needs a reading')
  if (plates[id]) {
    const snapshots = [0, 76, 100].map((value) => drawing(id, false, value) + drawing(id, true, value))
    assert.ok(
      snapshots.every((s) => s && !/NaN|Infinity|undefined/.test(s)),
      title,
    )
    if (plates[id].control) assert.ok(new Set(snapshots).size > 1, title + ' has a static control')
  }
}
exportCatalog(origin)
writeFileSync('dist/base.json', JSON.stringify(prefix))
for (const [from, to] of Object.entries(redirects)) {
  const dir = 'dist' + from.slice(prefix.length)
  mkdirSync(dir, { recursive: true })
  writeFileSync(
    dir + 'index.html',
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>Entry moved</title><link rel="canonical" href="' +
      origin +
      to +
      '"><meta http-equiv="refresh" content="0;url=' +
      to +
      '"><a href="' +
      to +
      '">Continue to Game Dev Workshop</a></html>',
  )
}
const shell = readFileSync('dist/index.html', 'utf8')
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
function lessons(items: typeof entries, comparison = false) {
  const bodies = Object.fromEntries(
    items.map(({ id, guide, limit, use, study, chapters }) => [
      id,
      comparison ? { guide, limit } : { guide, limit, use, study, chapters },
    ]),
  )
  return (
    '<script id="lessons" type="application/json">' +
    JSON.stringify(bodies).replaceAll('<', '\\u003c') +
    '</script>'
  )
}
const list = []
for (const path of [...routes, '/404/']) {
  const current = page(path)
  const { View, entry } = await screen(current)
  const { item, title, description, learning, evolution, place } = current
  const canonical = origin + (item?.path ?? path)
  const name = escape(
    [title, item?.acronym ? '(' + item.acronym + ')' : ''].join(' ').trim() + ' · Game Dev Workshop',
  )
  const noindex = [savedPath, '/404/'].includes(path)
  const meta = [
    item
      ? lessons([item])
      : current.comparison
        ? lessons(
            current.comparison.ids.map((id) => entries[id - 1]),
            true,
          )
        : '',
    '<title>' + name + '</title>',
    '<meta name="description" content="' + escape(description) + '">',
    '<meta property="og:title" content="' + name + '">',
    '<meta property="og:description" content="' + escape(description) + '">',
    '<meta property="og:locale" content="en_US">',
    '<meta property="og:type" content="' + (item ? 'article' : 'website') + '">',
    noindex ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + canonical + '">',
    base
      ? '<meta property="og:url" content="' +
        canonical +
        '"><meta property="og:image" content="' +
        base +
        (path === home
          ? '/art/observatory.webp">'
          : evolution
            ? (place ? place.poster.slice(prefix.length) : '/scenes/harbor-cover.webp') + '">'
            : learning?.course
              ? '/studies/' + learning.course.image + '.webp">'
              : item?.study
                ? '/studies/' + item.id + '.webp">'
                : '/art/far-1000.webp">')
      : '',
    item
      ? '<script type="application/ld+json">' +
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'DefinedTerm',
          name: item.title,
          alternateName: item.aliases,
          description,
          url: canonical,
          inLanguage: 'en',
        }).replaceAll('<', '\\u003c') +
        '</script>'
      : '',
  ].join('\n')
  const html = shell
    .replace('</head>', () => hints(prefix, entry, place?.key) + '\n</head>')
    .replace('<title>Game Dev Workshop</title>', () => meta)
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + renderToString(<App current={current} View={View} />) + '</div>',
    )
  if (path === '/404/') {
    writeFileSync('dist/404.html', html)
    continue
  }
  const file = path.slice(prefix.length)
  mkdirSync('dist' + file, { recursive: true })
  writeFileSync('dist' + file + 'index.html', html)
  if (!noindex) list.push(canonical)
}
writeFileSync(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n' + (base ? 'Sitemap: ' + base + '/sitemap.xml\n' : ''),
)
if (base)
  writeFileSync(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      list.map((url) => '<url><loc>' + url + '</loc></url>').join('') +
      '</urlset>',
  )
copyFileSync('LICENSE', 'dist/MIT.txt')
copyFileSync('node_modules/three/LICENSE', 'dist/three-LICENSE.txt')
for (const family of ['inter', 'space-grotesk'])
  copyFileSync('node_modules/@fontsource-variable/' + family + '/LICENSE', 'dist/' + family + '-LICENSE.txt')
writeFileSync(
  'dist/offline.html',
  shell.replace('</head>', () => lessons(entries) + '<meta name="robots" content="noindex"></head>'),
)
await publishWorker(
  prefix,
  entries.map((t) => t.id),
)
console.log(
  routes.length +
    ' routes, ' +
    Object.keys(demos).length +
    ' effect labs. ' +
    (base || 'Local build without public origin.'),
)
console.log(
  illustrated.length +
    ' diagrams (' +
    illustrated.filter((i) => plates[i].control).length +
    ' with controls), ' +
    entries.filter((t) => t.study).length +
    ' concept illustrations, ' +
    new Set([...illustrated, ...Object.keys(demos).map(Number)]).size +
    ' terms with visuals',
)
