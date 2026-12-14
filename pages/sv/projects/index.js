export { default } from '../../projects/index'
import { getStaticProps as getPageProps } from '../../projects/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
