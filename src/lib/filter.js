import { readState, STATE_FEATURES } from '../data/features.js'

/** Apps of one type that answer every needed feature with a plain yes. */
export function filterApps(apps, { type, need }) {
  const needed = STATE_FEATURES.filter(feature => need.includes(feature.id))
  return apps.filter(app =>
    (type === 'all' || app.category === type) &&
    needed.every(feature => readState(app, feature).state === 'yes'))
}

/** True when the apps do not all give the same answer. A note alone is not a different answer. */
export function differs(apps, feature) {
  return new Set(apps.map(app => [app[feature.id]].flat()[0])).size > 1
}
