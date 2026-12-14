export { default } from '../../hur-gar-det/index'
import { getStaticProps as getPageProps } from '../../hur-gar-det/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
