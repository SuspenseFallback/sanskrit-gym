import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../data/notes/curriculum.js'
import { routeFromLocation } from '../hooks/useRoute.js'
import { buildRobots, buildSitemap, SITE_URL, sitemapPaths } from './sitemap.js'

test('the sitemap lists real pages once each, including every lesson', () => {
  const paths = sitemapPaths()
  assert.equal(new Set(paths).size, paths.length)
  for (const path of paths) {
    assert.match(path, /^\/[a-z0-9/-]*$/u)
    assert.ok(routeFromLocation({ pathname: path, search: '', hash: '' }).known, path)
  }
  for (const { id } of lessons) assert.ok(paths.includes(`/notes/${id}`), id)
  assert.ok(!paths.includes('/practice/recent'))
})

test('the sitemap uses full addresses, and robots.txt points to it', () => {
  const locations = [...buildSitemap().matchAll(/<loc>(.*?)<\/loc>/gu)].map(([, url]) => url)
  assert.deepEqual(locations, sitemapPaths().map((path) => `${SITE_URL}${path}`))
  assert.ok(buildRobots().includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
})
