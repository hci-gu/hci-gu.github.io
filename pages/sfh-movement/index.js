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
          introScreenshot="/img/sfh-movement/screenshot_intro.png"
          screenshot="/img/sfh-movement/screenshot.png"
          appstore="https://apps.apple.com/us/app/id1556414814"
          googlePlay="https://play.google.com/store/apps/details?id=com.wfhmovement.app.sfh"
        />
      )}
    />
  )
}

export async function getStaticProps(context) {
  return getPageProps('/sfh-movement', context.locale)
}
