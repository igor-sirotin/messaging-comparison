import { apps } from '../data/apps.js'
import { CATEGORIES } from '../data/categories.js'

const idsOf = list => list.map(app => app.id)

/** Each preset picks its apps in the selector. */
export const PRESETS = [
  { id: 'all', label: 'All', apps: idsOf(apps) },
  ...CATEGORIES.map(({ id, label }) => ({ id, label, apps: idsOf(apps.filter(app => app.category === id)) })),
  { id: 'none', label: 'None', apps: [] },
]

/** The preset that picks exactly these apps, in any order. */
export const presetOf = picked =>
  PRESETS.find(preset => preset.apps.length === picked.length && preset.apps.every(id => picked.includes(id)))
