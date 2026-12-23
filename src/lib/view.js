import { apps } from '../data/apps.js'
import { CATEGORIES } from '../data/categories.js'
import { GROUPS, STATE_FEATURES } from '../data/features.js'

/**
 * What the page shows lives in the address after the #, so a comparison can be shared as a link:
 * #compare=signal,wire&app=olvid. Links are typed and edited by people, so anything unknown is dropped.
 */

export const MAX_COMPARED = 4

/** Groups that have a table in the overview. */
export const VIEWS = GROUPS.filter(group => group.features.some(feature => feature.type === 'state'))

export const DEFAULTS = {
  type: 'all',
  need: [],
  view: 'encryption',
  compare: ['signal', 'whatsapp', 'telegram'],
  app: null,
}

const appIds = apps.map(app => app.id)
const stateIds = STATE_FEATURES.map(feature => feature.id)

const oneOf = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback)
const listOf = (value, allowed) => [...new Set(value.split(','))].filter(item => allowed.includes(item))

export function parseView(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  return {
    type: oneOf(params.get('type'), CATEGORIES.map(category => category.id), DEFAULTS.type),
    need: listOf(params.get('need') ?? '', stateIds),
    view: oneOf(params.get('view'), VIEWS.map(group => group.id), DEFAULTS.view),
    compare: params.has('compare') ? listOf(params.get('compare'), appIds).slice(0, MAX_COMPARED) : DEFAULTS.compare,
    app: oneOf(params.get('app'), appIds, DEFAULTS.app),
  }
}

/** Only what differs from the defaults, so the plain page keeps a plain address. */
export function formatView(view) {
  const parts = Object.keys(DEFAULTS)
    .filter(key => String(view[key]) !== String(DEFAULTS[key]))
    .map(key => `${key}=${view[key] ?? ''}`)
  return parts.length ? `#${parts.join('&')}` : ''
}
