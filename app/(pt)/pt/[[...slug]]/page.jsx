import { SitePage, siteMetadata, staticParams } from '../../../../src/next/site'

// Every page is built at deploy time; any other URL is a 404.
export const dynamicParams = false
export const generateStaticParams = staticParams

export async function generateMetadata({ params }) {
  const { slug } = await params
  return siteMetadata('pt', slug)
}

export default async function Page({ params }) {
  const { slug } = await params
  return <SitePage lang="pt" slug={slug} />
}
