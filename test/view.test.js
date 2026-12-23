import assert from 'node:assert/strict'
import { test } from 'node:test'
import { apps } from '../src/data/apps.js'
import { readState } from '../src/data/features.js'
import { differs, filterApps } from '../src/lib/filter.js'
import { DEFAULTS, formatView, parseView } from '../src/lib/view.js'

test('a plain address gives the defaults, and the defaults a plain address', () => {
  assert.deepEqual(parseView(''), DEFAULTS)
  assert.equal(formatView(DEFAULTS), '')
})

test('a view survives the round trip', () => {
  const view = { type: 'p2p', need: ['pfs', 'noPhone'], view: 'identity', compare: ['wire', 'olvid'], app: 'briar' }
  assert.deepEqual(parseView(formatView(view)), view)
  const nothing = { ...DEFAULTS, compare: [] }
  assert.deepEqual(parseView(formatView(nothing)), nothing)
})

test('unknown and repeated values are dropped', () => {
  assert.deepEqual(parseView('#type=x&need=pfs,__proto__,pfs&view=network&app=constructor&compare=signal,nope,signal'), {
    ...DEFAULTS, need: ['pfs'], compare: ['signal'],
  })
  assert.deepEqual(parseView('#%E0%A4%A'), DEFAULTS)
})

test('no more than four apps are compared', () => {
  assert.deepEqual(parseView('#compare=signal,wire,olvid,tox,briar').compare, ['signal', 'wire', 'olvid', 'tox'])
})

test('the filter wants a plain yes', () => {
  const found = filterApps(apps, { type: 'all', need: ['pq', 'noPhone'] })
  assert.ok(found.length > 0)
  for (const app of found) {
    assert.equal(readState(app, { id: 'pq' }).state, 'yes')
    assert.equal(readState(app, { id: 'noPhone' }).state, 'yes')
  }
  assert.ok(filterApps(apps, { type: 'federated', need: [] }).every(app => app.category === 'federated'))
})

test('neutral features carry no rating', () => {
  assert.equal(readState({ p2p: 'no' }, { id: 'p2p', rated: false }).rating, 'none')
  assert.equal(readState({ pfs: 'no' }, { id: 'pfs' }).rating, 'poor')
})

test('answers differ by state, not by note', () => {
  const calls = { id: 'calls' }
  assert.equal(differs([{ calls: 'yes' }, { calls: ['yes', 'In beta.'] }], calls), false)
  assert.equal(differs([{ calls: 'yes' }, { calls: ['partial', 'In beta.'] }], calls), true)
})
