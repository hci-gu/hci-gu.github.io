export { default } from '../../swedeheart/privacy-policy'
import { getStaticProps as getPageProps } from '../../swedeheart/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
