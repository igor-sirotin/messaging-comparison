import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { apps } from '../src/data/apps.js'
import { CATEGORIES } from '../src/data/categories.js'
import { FEATURES, NEEDS_NOTE, readState, STATES } from '../src/data/features.js'

const OTHER_FIELDS = ['id', 'name', 'logo', 'category', 'checked', 'status', 'tagline', 'pros', 'cons', 'centralPoints', 'sources']
const isText = value => typeof value === 'string' && value.trim() === value && value !== ''

test('ids are unique and safe in an address', () => {
  assert.equal(new Set(apps.map(app => app.id)).size, apps.length)
  for (const app of apps) assert.match(app.id, /^[a-z0-9-]+$/)
})

for (const app of apps) {
  test(`${app.name} is complete`, () => {
    for (const key of ['name', 'tagline']) assert.ok(isText(app[key]), key)
    if ('status' in app) assert.ok(isText(app.status), 'status')
    assert.ok(CATEGORIES.some(({ id }) => id === app.category), 'category')
    assert.match(app.checked, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(!Number.isNaN(Date.parse(app.checked)))

    for (const feature of FEATURES) {
      if (feature.type === 'text') {
        assert.ok(isText(app[feature.id]), feature.id)
        continue
      }
      const [state, note, ...rest] = [app[feature.id]].flat()
      assert.ok(Object.hasOwn(STATES, state), `${feature.id}: ${state}`)
      assert.equal(rest.length, 0, feature.id)
      if (note !== undefined) assert.ok(isText(note), `${feature.id} note`)
      if (NEEDS_NOTE.includes(state)) assert.ok(note, `${feature.id} is ${state} without a note`)
    }

    for (const key of ['pros', 'cons', 'centralPoints']) {
      assert.ok(app[key].length > 0 && app[key].every(isText), key)
    }
    assert.ok(app.sources.length > 0)
    for (const [title, href] of app.sources) {
      assert.ok(isText(title))
      assert.equal(new URL(href).protocol, 'https:')
    }

    const known = [...OTHER_FIELDS, ...FEATURES.map(feature => feature.id)]
    assert.deepEqual(Object.keys(app).filter(key => !known.includes(key)), [])
  })

  test(`${app.name} does not contradict itself`, () => {
    const state = id => readState(app, { id }).state
    if (state('anonymous') === 'yes') assert.equal(state('noPhone'), 'yes')
    if (state('federated') === 'yes') assert.equal(state('selfHost'), 'yes')
    if (state('pcs') === 'yes') assert.equal(state('pfs'), 'yes')
  })
}

test('every logo is used, and every app has one', () => {
  for (const app of apps) assert.ok(existsSync(new URL(`../public/logos/${app.logo}`, import.meta.url)), app.logo)
  const files = readdirSync(new URL('../public/logos/', import.meta.url))
  assert.deepEqual(files.sort(), apps.map(app => app.logo).sort())
})
