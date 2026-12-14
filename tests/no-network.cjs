// Preload during a build to prove page generation cannot contact external data services.
// Next's worker coordination still uses loopback HTTP.
const http = require('node:http')
const https = require('node:https')
function check(input) {
  const hostname = typeof input === 'string' || input instanceof URL
    ? new URL(input).hostname : input.hostname || input.host || 'localhost'
  if (!['localhost', '127.0.0.1', '::1', '[::1]'].includes(hostname)) {
    throw new Error(`External network disabled for static build: ${hostname}`)
  }
}
const originalFetch = globalThis.fetch
globalThis.fetch = function (input, ...args) {
  check(typeof input === 'object' && !(input instanceof URL) ? input.url : input)
  return originalFetch(input, ...args)
}
for (const module of [http, https]) {
  for (const name of ['request', 'get']) {
    const original = module[name]
    module[name] = function (input, ...args) {
      check(input)
      return original.call(this, input, ...args)
    }
  }
}
