import Error from 'next/error'
import { getPageProps } from '../lib/server/cms'

export default function NotFound() {
  return <Error statusCode={404} />
}

export async function getStaticProps(context) {
  return getPageProps('/404', context.locale)
}
