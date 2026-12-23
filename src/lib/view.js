import { apps } from '../data/apps.js'
import { STATE_FEATURES } from '../data/features.js'

export const APP_IDS = apps.map(app => app.id)
export const NEED_IDS = STATE_FEATURES.map(feature => feature.id)

/**
 * What the page shows lives in the address after the #, so a comparison can be shared as a link:
 * #apps=signal,wire&need=pfs. Links are typed and edited by people, so anything unknown is dropped.
 */
export const DEFAULTS = {
  apps: APP_IDS, // the picked ones
  need: [],
  app: null, // the one whose details are open
}

/** The known ids in a comma-separated value, in the order of the page. */
function listOf(value, allowed) {
  const ids = value.split(',')
  return allowed.filter(id => ids.includes(id))
}

/** "apps=" picks none on purpose. A list without a single known app is a broken link and shows all. */
function readApps(value) {
  const picked = listOf(value ?? '', APP_IDS)
  return picked.length > 0 || value === '' ? picked : DEFAULTS.apps
}

export function parseView(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  return {
    apps: readApps(params.get('apps')),
    need: listOf(params.get('need') ?? '', NEED_IDS),
    app: APP_IDS.includes(params.get('app')) ? params.get('app') : DEFAULTS.app,
  }
}

/** Only what differs from the defaults, so the plain page keeps a plain address. */
export function formatView(view) {
  const parts = Object.keys(DEFAULTS)
    .filter(key => String(view[key]) !== String(DEFAULTS[key]))
    .map(key => `${key}=${view[key]}`)
  return parts.length ? `#${parts.join('&')}` : ''
}
