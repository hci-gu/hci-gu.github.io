import { getPageProps, getTextPagePaths } from '../../lib/server/cms'
import styled from '@emotion/styled'
import { middleContent, mobile, renderRichText } from '../../lib/utils/layout'

const Container = styled.div`
  font-family: 'Manrope';
  ${mobile()} {
    padding-top: 0;
  }
`

const Content = styled.div`
  ${middleContent()}
`

export default function ({ content }) {
  return (
    <Container>
      <Content>{renderRichText(content)}</Content>
    </Container>
  )
}

export async function getStaticProps(context) {
  return getPageProps(`/${context.params.slug.join('/')}`, context.locale)
}

export async function getStaticPaths(context = {}) {
  return getTextPagePaths(context.locale)
}
