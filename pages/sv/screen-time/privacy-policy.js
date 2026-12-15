export { default } from '../../screen-time/privacy-policy'
import { getStaticProps as getPageProps } from '../../screen-time/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
