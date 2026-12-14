import { localizedPath } from '../lib/utils/locale.mjs'
import { useLocale } from '../lib/utils/use-locale'

export default function LocalizedLink({ href, children, ...props }) {
  return <a href={localizedPath(href, useLocale())} {...props}>{children}</a>
}
