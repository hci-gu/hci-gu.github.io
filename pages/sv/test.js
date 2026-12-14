export { default } from '../test'

export async function getStaticProps() {
  return { props: { locale: 'sv' } }
}
