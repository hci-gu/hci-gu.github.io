export const LOCALES = ['en-US', 'sv']

// Pages backed by the CMS. Other pages (e.g. Wheelability) live entirely in code.
export const TEXT_PAGES = {
  '/brytpunkten': '4SbOuCOjtMhX8QIdw0oCpO',
  '/brytpunkten/privacy-policy': 'xDlmZr4IMSVdoR9kPsU9R',
  '/hur-gar-det': '6PmGZQWmj1g9eKDDwGnJqG',
  '/hur-gar-det/privacy-policy': '4veVCa4pHaOL5ufaFwUqct',
  '/wfh-movement/privacy-policy': '72C8wbuNa19PpNOKGDOHG',
  '/sfh-movement/privacy-policy': '72C8wbuNa19PpNOKGDOHG',
  '/rulla-pa/privacy-policy': '2qmRfkw2eLhhIVFOGWBhd8',
  '/screen-time/privacy-policy': '2iYgD6Q3FYD3s69TGoe5Va',
  '/swedeheart/privacy-policy': '4tn5NvbjwPSEtm55de97O1',
}

export const PROJECT_PAGES = {
  '/wfh-movement': '7KTLMwpXTnYG9r2HHBUcjQ',
  '/sfh-movement': 'sw3NKWxaSum0MDkyydCp4',
}

export const CMS_ROUTES = [
  '/', '/people', '/projects', '/education', '/appademin', '/publications',
  ...Object.keys(TEXT_PAGES), ...Object.keys(PROJECT_PAGES), '/404',
]

export const CODE_ROUTES = ['/rulla-pa', '/wheelability', '/test']
export const STATIC_ROUTES = [...CMS_ROUTES, ...CODE_ROUTES]

export function validateSlug(slug) {
  if (typeof slug !== 'string' || !slug || slug.split('/').some(
    (part) => !part || part === '.' || part === '..' || /[?#\\%]/.test(part)
  ) || /^(sv|api|_next)(\/|$)/.test(slug)) {
    throw new Error(`Invalid CMS slug: ${JSON.stringify(slug)}`)
  }
  return slug
}
