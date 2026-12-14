export { default } from '../../wheelability/index'

export async function getStaticProps() {
  return { props: { locale: 'sv' } }
}
