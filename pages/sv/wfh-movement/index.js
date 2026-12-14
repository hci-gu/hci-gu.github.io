export { default } from '../../wfh-movement/index'
import { getStaticProps as getPageProps } from '../../wfh-movement/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
