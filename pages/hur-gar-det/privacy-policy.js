import TextPage from '../../components/TextPage'
import { getPageProps } from '../../lib/server/cms'

export default function Page({ content }) {
  return <TextPage page={content} />
}

export async function getStaticProps(context) {
  return getPageProps('/hur-gar-det/privacy-policy', context.locale)
}
