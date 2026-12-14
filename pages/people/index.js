import { getPageProps } from '../../lib/server/cms'
import styled from '@emotion/styled'
import { middleContent, mobile } from '../../lib/utils/layout'
import Team from '../../components/Team'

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
      <Content>
        <Team {...content.team} />
      </Content>
    </Container>
  )
}

export async function getStaticProps(context) {
  return getPageProps('/people', context.locale)
}
