import { apps } from '../data/apps.js'
import { CATEGORIES } from '../data/categories.js'
import { GROUPS, STATE_FEATURES } from '../data/features.js'

/**
 * What the page shows lives in the address after the #, so a comparison can be shared as a link:
 * #tab=compare&compare=signal,wire. Links are typed and edited by people, so anything unknown is dropped.
 */

export const MAX_COMPARED = 6

export const TABS = [
  { id: 'apps', label: 'All apps', about: 'Every messenger in one table' },
  { id: 'compare', label: 'Compare', about: 'The ones you pick, side by side' },
]

/** Groups that have a table in the overview. */
export const VIEWS = GROUPS.filter(group => group.features.some(feature => feature.type === 'state'))

export const DEFAULTS = {
  tab: 'apps',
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
    tab: oneOf(params.get('tab'), TABS.map(tab => tab.id), params.has('compare') ? 'compare' : DEFAULTS.tab),
    type: oneOf(params.get('type'), CATEGORIES.map(category => category.id), DEFAULTS.type),
    need: listOf(params.get('need') ?? '', stateIds),
    view: oneOf(params.get('view'), VIEWS.map(group => group.id), DEFAULTS.view),
    compare: params.has('compare') ? listOf(params.get('compare'), appIds).slice(0, MAX_COMPARED) : DEFAULTS.compare,
    app: oneOf(params.get('app'), appIds, DEFAULTS.app),
  }
}

/**
 * Only what differs from the defaults, so the plain page keeps a plain address. The tab is always
 * named next to a choice of apps, because a bare #compare=signal,wire opens the comparison.
 */
export function formatView(view) {
  const changed = key => String(view[key]) !== String(DEFAULTS[key])
  const parts = Object.keys(DEFAULTS)
    .filter(key => changed(key) || (key === 'tab' && changed('compare')))
    .map(key => `${key}=${view[key] ?? ''}`)
  return parts.length ? `#${parts.join('&')}` : ''
}
