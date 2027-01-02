import { lessons } from '../data/notes/curriculum.js'
import { urlForRoute } from '../hooks/useRoute.js'

// The live address. Change it here if the site moves to another domain.
export const SITE_URL = 'https://sanskrit-gym.vercel.app'

// Pages worth finding in a search. Left out: recent sessions, which are private to each browser,
// and practice sessions, which are reached from their pickers.
export function sitemapPaths() {
  return [
    ...['home', 'topics', 'verbs', 'nouns', 'notes'].map((page) => urlForRoute(page)),
    ...lessons.map(({ id }) => urlForRoute('notes', { lessonId: id })),
  ]
}

// Every path is made of plain letters, digits, hyphens and slashes, so nothing needs XML escaping.
export function buildSitemap() {
  const urls = sitemapPaths().map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}

export function buildRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
}
