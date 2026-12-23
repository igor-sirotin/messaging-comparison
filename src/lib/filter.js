import { readState, STATE_FEATURES } from '../data/features.js'

const ENOUGH = ['yes', 'partial']

/** The picked apps, or all of them when none is picked, that have every needed feature at least partly. */
export function filterApps(apps, { apps: picked, need }) {
  const needed = STATE_FEATURES.filter(feature => need.includes(feature.id))
  return apps.filter(app =>
    (picked.length === 0 || picked.includes(app.id)) &&
    needed.every(feature => ENOUGH.includes(readState(app, feature).state)))
}

export const toggle = (list, id) => (list.includes(id) ? list.filter(other => other !== id) : [...list, id])
