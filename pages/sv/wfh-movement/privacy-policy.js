export { default } from '../../wfh-movement/privacy-policy'
import { getStaticProps as getPageProps } from '../../wfh-movement/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
