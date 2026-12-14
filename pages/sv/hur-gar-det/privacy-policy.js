export { default } from '../../hur-gar-det/privacy-policy'
import { getStaticProps as getPageProps } from '../../hur-gar-det/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
