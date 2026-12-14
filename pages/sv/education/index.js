export { default } from '../../education/index'
import { getStaticProps as getPageProps } from '../../education/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
