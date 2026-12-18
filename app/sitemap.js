import { sitePaths, sitemapUrl } from '../src/next/site'

export default async function sitemap() {
  const { listed } = await sitePaths()
  const lastModified = new Date()
  return listed.flatMap((p) =>
    ['en', 'pt'].map((l) => ({
      url: sitemapUrl(p, l),
      lastModified,
      alternates: { languages: { en: sitemapUrl(p, 'en'), 'pt-PT': sitemapUrl(p, 'pt'), 'x-default': sitemapUrl(p, 'en') } },
    }))
  )
}
