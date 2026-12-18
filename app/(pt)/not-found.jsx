import { NotFoundPage, notFoundMetadata } from '../../src/next/site'

export const generateMetadata = () => notFoundMetadata('pt')

export default function NotFound() {
  return <NotFoundPage lang="pt" />
}
