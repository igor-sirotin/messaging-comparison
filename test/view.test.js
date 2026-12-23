import assert from 'node:assert/strict'
import { test } from 'node:test'
import { apps } from '../src/data/apps.js'
import { CATEGORIES } from '../src/data/categories.js'
import { readState, readText } from '../src/data/features.js'
import { filterApps, toggle } from '../src/lib/filter.js'
import { PRESETS, presetOf } from '../src/lib/presets.js'
import { DEFAULTS, formatView, parseView } from '../src/lib/view.js'

test('a plain address gives the defaults, and the defaults a plain address', () => {
  assert.deepEqual(parseView(''), DEFAULTS)
  assert.equal(formatView(DEFAULTS), '')
})

test('a view survives the round trip', () => {
  const view = { apps: ['wire', 'olvid'], need: ['pfs', 'noPhone'], app: 'briar' }
  assert.equal(formatView(view), '#apps=wire,olvid&need=pfs,noPhone&app=briar')
  assert.deepEqual(parseView(formatView(view)), view)
})

test('unknown and repeated values are dropped', () => {
  assert.deepEqual(parseView('#need=pfs,__proto__,pfs&app=constructor&apps=signal,nope,signal'), {
    apps: ['signal'], need: ['pfs'], app: null,
  })
  assert.deepEqual(parseView('#%E0%A4%A'), DEFAULTS)
})

test('no picked app shows all, picked ones only themselves', () => {
  assert.equal(filterApps(apps, DEFAULTS).length, apps.length)
  assert.deepEqual(filterApps(apps, { apps: ['wire', 'signal'], need: [] }).map(app => app.id), ['signal', 'wire'])
})

test('must have keeps yes and partly, and nothing else', () => {
  for (const id of ['pq', 'e2ee', 'pfs']) {
    const found = filterApps(apps, { apps: [], need: [id] })
    const states = list => new Set(list.map(app => readState(app, { id }).state))
    assert.deepEqual([...states(found)].sort(), ['partial', 'yes'], id)
    const dropped = states(apps.filter(app => !found.includes(app)))
    assert.ok(!dropped.has('yes') && !dropped.has('partial'), id)
  }
})

test('several needs and a pick apply together', () => {
  const found = filterApps(apps, { apps: ['signal', 'threema', 'briar'], need: ['noPhone', 'calls'] })
  assert.deepEqual(found.map(app => app.id), ['threema'])
})

test('a type is a preset of the picked apps', () => {
  assert.equal(presetOf([]).id, 'all')
  for (const { id } of CATEGORIES) {
    const preset = PRESETS.find(other => other.id === id)
    assert.ok(preset.apps.length > 0, id)
    assert.ok(preset.apps.every(app => apps.find(other => other.id === app).category === id), id)
    assert.equal(presetOf([...preset.apps].reverse()), preset)
    assert.equal(presetOf(toggle(preset.apps, preset.apps[0]))?.id === id, false)
  }
})

test('neutral features carry no rating', () => {
  assert.equal(readState({ p2p: 'no' }, { id: 'p2p', rated: false }).rating, 'none')
  assert.equal(readState({ pfs: 'no' }, { id: 'pfs' }).rating, 'poor')
})

test('a text answer is its own short form when there is nothing to add', () => {
  assert.deepEqual(readText('Free'), { short: 'Free', full: 'Free' })
  assert.deepEqual(readText(['US', 'United States']), { short: 'US', full: 'United States' })
})
