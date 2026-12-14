export { default } from '../../rulla-pa/privacy-policy'
import { getStaticProps as getPageProps } from '../../rulla-pa/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
