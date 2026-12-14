import { useRouter } from 'next/router'
import { localeForPath } from './locale.mjs'

export function useLocale() {
  // pathname is available during prerendering, including catch-all routes.
  return localeForPath(useRouter().pathname)
}
