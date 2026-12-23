import { readState, STATE_FEATURES } from '../data/features.js'

const ENOUGH = ['yes', 'partial']

/** True when the app answers every needed feature with "Yes" or "Partly". */
export function hasAll(app, need) {
  return STATE_FEATURES
    .filter(feature => need.includes(feature.id))
    .every(feature => ENOUGH.includes(readState(app, feature).state))
}

/** The rows of the table: picked, and not ruled out by a must-have. */
export const filterApps = (apps, view) =>
  apps.filter(app => view.apps.includes(app.id) && hasAll(app, view.need))

/** Adds or removes one id. The result keeps the order of `all`, so equal choices look equal. */
export const toggle = (all, chosen, id) => all.filter(other => chosen.includes(other) !== (other === id))
