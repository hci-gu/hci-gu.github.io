import { getPageProps } from '../../lib/server/cms'
import styled from '@emotion/styled'
import Education from '../../components/Education'
import { middleContent, mobile } from '../../lib/utils/layout'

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
        {content.coursesCollection.items && (
          <Education
            title={content.educationTitle}
            description={content.educationDescription}
            courses={content.coursesCollection.items}
          />
        )}
      </Content>
    </Container>
  )
}

export async function getStaticProps(context) {
  return getPageProps('/education', context.locale)
}
