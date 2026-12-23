import { apps } from '../data/apps.js'
import { STATE_FEATURES } from '../data/features.js'

/**
 * What the page shows lives in the address after the #, so a comparison can be shared as a link:
 * #apps=signal,wire&need=pfs. Links are typed and edited by people, so anything unknown is dropped.
 */
export const DEFAULTS = {
  apps: [], // the picked ones; none picked shows all
  need: [],
  app: null, // the one whose details are open
}

const appIds = apps.map(app => app.id)
const stateIds = STATE_FEATURES.map(feature => feature.id)

const listOf = (value, allowed) => [...new Set((value ?? '').split(','))].filter(item => allowed.includes(item))

export function parseView(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  return {
    apps: listOf(params.get('apps'), appIds),
    need: listOf(params.get('need'), stateIds),
    app: appIds.includes(params.get('app')) ? params.get('app') : DEFAULTS.app,
  }
}

/** Only what differs from the defaults, so the plain page keeps a plain address. */
export function formatView(view) {
  const parts = Object.keys(DEFAULTS)
    .filter(key => String(view[key]) !== String(DEFAULTS[key]))
    .map(key => `${key}=${view[key]}`)
  return parts.length ? `#${parts.join('&')}` : ''
}
