import RootHtml from '../src/next/RootHtml'
import { NotFoundPage, notFoundMetadata } from '../src/next/site'

export const generateMetadata = () => notFoundMetadata('en')

// Any URL outside the site's routes (there are several root layouts, one per language).
export default function GlobalNotFound() {
  return (
    <RootHtml lang="en">
      <NotFoundPage lang="en" />
    </RootHtml>
  )
}
