import { NotFoundPage, notFoundMetadata } from '../../src/next/site'

export const generateMetadata = () => notFoundMetadata('en')

export default function NotFound() {
  return <NotFoundPage lang="en" />
}
