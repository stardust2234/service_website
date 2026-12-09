import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { XMLParser } from 'fast-xml-parser'
import { describe, expect, it } from 'vitest'
import { articles } from '@/config/articles'

execFileSync(process.execPath, ['scripts/generate-content-index.mjs'], {
  cwd: process.cwd(),
  stdio: 'ignore',
})
const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8')
const parsedSitemap = new XMLParser().parse(sitemap)
const routes = new Set(parsedSitemap.urlset.url.map(({ loc }: { loc: string }) => loc))
const staticRoutes = [
  'https://propelup.co.uk/',
  'https://propelup.co.uk/tools',
  'https://propelup.co.uk/articles',
  'https://propelup.co.uk/career',
  'https://propelup.co.uk/cookie-policy',
  'https://propelup.co.uk/privacy-policy',
  'https://propelup.co.uk/terms',
]
const expectedRoutes = new Set([
  ...staticRoutes,
  ...articles.map((article) => `https://propelup.co.uk/articles/${article.slug}`),
])

describe('sitemap', () => {
  it('includes every public route', () => {
    expect(routes).toEqual(expectedRoutes)
  })
})
