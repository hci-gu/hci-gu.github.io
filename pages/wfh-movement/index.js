import Introduction from '../../components/projects/Introduction'
import Project from '../../components/projects/Project'
import { getPageProps } from '../../lib/server/cms'

export default function Page({ content }) {
  return (
    <Project
      project={content}
      intro={() => (
        <Introduction
          {...content}
          introScreenshot="/img/wfh-movement/screenshot_intro.png"
          screenshot="/img/wfh-movement/screenshot.png"
          appstore="https://apps.apple.com/us/app/id1518224904"
        />
      )}
    />
  )
}

export async function getStaticProps(context) {
  return getPageProps('/wfh-movement', context.locale)
}
