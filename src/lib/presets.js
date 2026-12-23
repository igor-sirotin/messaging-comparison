import { apps } from '../data/apps.js'
import { CATEGORIES } from '../data/categories.js'

/** Each type picks its apps in the selector. "All" picks none, which shows every app. */
export const PRESETS = [
  { id: 'all', label: 'All', apps: [] },
  ...CATEGORIES.map(({ id, label }) => ({
    id,
    label,
    apps: apps.filter(app => app.category === id).map(app => app.id),
  })),
]

/** The preset that picks exactly these apps, in any order. */
export const presetOf = picked =>
  PRESETS.find(preset => preset.apps.length === picked.length && preset.apps.every(id => picked.includes(id)))
