export { default } from '../../rulla-pa/index'

export async function getStaticProps() {
  return { props: { locale: 'sv' } }
}
