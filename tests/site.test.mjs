// Smoke tests for the built site. Run with `npm test` (builds first).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const read = (path) => readFile(new URL(path, dist), 'utf8')

test('home page renders the core content', async () => {
  const html = await read('index.html')
  assert.match(html, /<title>Darryl Snow \| Product Manager<\/title>/)
  assert.match(html, /<h1[^>]*>Darryl Snow<\/h1>/)
  assert.match(html, />Product Manager</)
  assert.doesNotMatch(html, /Digital Product Manager/)
  assert.match(html, /华语/)
  assert.doesNotMatch(html, /中文|&#20013;/)
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/darrylsnow\/"/)
  assert.match(html, /href="https:\/\/github\.com\/snowman-repos"/)
  assert.match(html, /href="mailto:0nkn4ztf@anonaddy\.com"/)
  assert.match(html, /Singapore/)
  assert.match(html, /<svg/, 'icons are inlined')
})

test('home page has SEO and social meta tags', async () => {
  const html = await read('index.html')
  assert.match(html, /<html lang="en"/)
  assert.match(html, /<meta name="description" content="[^"]+"/)
  assert.match(html, /<meta property="og:title" content="Product Manager"/)
  assert.match(html, /<meta property="og:image" content="https:\/\/darrylsnow\.com\/[^"]+"/)
  assert.match(html, /<meta name="twitter:card" content="summary"/)
  assert.match(html, /<link rel="manifest" href="\/manifest\.webmanifest"/)
})

test('structured data is valid JSON', async () => {
  const html = await read('index.html')
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, 'JSON-LD block present')
  const page = JSON.parse(match[1])
  assert.equal(page['@context'], 'https://schema.org')
  assert.equal(page['@type'], 'ProfilePage')
  assert.match(page.dateCreated, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
  assert.match(page.dateModified, /^\d{4}-\d{2}-\d{2}T/)
  const data = page.mainEntity
  assert.equal(data['@type'], 'Person')
  assert.equal(data['@context'], undefined)
  assert.match(data.description, /Open Government Products/)
  assert.equal(data.name, 'Darryl Snow')
  assert.equal(data.jobTitle, 'Product Manager')
  assert.equal(data.worksFor['@type'], 'Organization')
  assert.equal(data.worksFor.name, 'Open Government Products')
  assert.equal(data.worksFor.url, 'https://www.open.gov.sg/')
  assert.equal(data.worksFor.address.postalCode, '189554')
  assert.equal(data.worksFor.telephone, undefined)
  assert.equal(data.telephone, '+65 9164 8926')
  assert.equal(data.hasOccupation.name, 'Product Manager')
  assert.equal(data.hasOccupation.estimatedSalary, undefined)
  assert.equal(data.hasOccupation.occupationLocation, undefined)
  assert.ok(data.hasOccupation.skills.includes('enterprise AI'))
  assert.ok(data.hasOccupation.responsibilities.includes('team leadership'))
  assert.ok(data.hasOccupation.responsibilities.includes('planning team sizing and allocations'))
  assert.ok(data.hasOccupation.responsibilities.includes('managing costs'))
  assert.ok(data.hasOccupation.skills.includes('AI evaluation and quality'))
  assert.ok(!data.knowsAbout.includes('PWA'))
})

test('random facts are up to date', async () => {
  const source = await readFile(
    new URL('../src/components/random-facts.tsx', import.meta.url),
    'utf8'
  )
  assert.match(source, /travelled to 35 countries/)
  assert.match(source, /over 41 years of practice/)
})

test('no references to the old employer remain', async () => {
  for (const page of ['index.html', '404.html']) {
    assert.doesNotMatch(await read(page), /Pivotal|WeWork|Mountain View|tanzu/i)
  }
})

test('description names the current employer', async () => {
  const html = await read('index.html')
  assert.match(
    html,
    /<meta name="description" content="Darryl is a product manager at Open Government Products, Singapore\."/
  )
})

test('the profile picture is an optimised image', async () => {
  const html = await read('index.html')
  assert.match(
    html,
    /<img[^>]+alt="Darryl Snow"[^>]+src="\/_astro\/[^"]+\.webp"|<img[^>]+src="\/_astro\/[^"]+\.webp"[^>]+alt="Darryl Snow"/
  )
})

test('the closed facts pop-up is hidden from assistive tech', async () => {
  const html = await read('index.html')
  const modal = html.match(/<div[^>]*id="facts"[^>]*>/)[0]
  assert.match(modal, /\binert\b/)
  assert.doesNotMatch(modal, /aria-modal="true"/)
})

test('every id on each page is unique', async () => {
  for (const page of ['index.html', '404.html']) {
    const ids = [...(await read(page)).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
    const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i)
    assert.deepEqual(duplicates, [], `duplicate ids on ${page}`)
  }
})

test('404 page exists with a link home', async () => {
  const html = await read('404.html')
  assert.doesNotMatch(html, /application\/ld\+json/, 'no profile data on the 404 page')
  assert.match(html, /404: Not found/)
  assert.match(html, /href="\/"/)
})

test('old Gatsby service worker is replaced by a self-removing one', async () => {
  const sw = await read('sw.js')
  assert.match(sw, /unregister\(\)/)
  assert.match(sw, /caches\.delete/)
})

test('manifest and favicons are published', async () => {
  const manifest = JSON.parse(await read('manifest.webmanifest'))
  assert.equal(manifest.name, 'Darryl Snow')
  for (const icon of manifest.icons) {
    await access(new URL(icon.src.replace(/^\//, ''), dist))
  }
  await access(new URL('favicon.ico', dist))
})
