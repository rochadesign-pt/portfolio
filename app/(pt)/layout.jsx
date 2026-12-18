import RootHtml from '../../src/next/RootHtml'
export { viewport } from '../../src/next/RootHtml'

export default function Layout({ children }) {
  return <RootHtml lang="pt-PT">{children}</RootHtml>
}
