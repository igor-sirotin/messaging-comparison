import { useState } from 'react'
import { apps } from '../data/apps.js'
import { CATEGORIES } from '../data/categories.js'
import { readState, STATE_FEATURES } from '../data/features.js'
import { filterApps } from '../lib/filter.js'
import { MAX_COMPARED, VIEWS } from '../lib/view.js'
import Badge from './Badge.jsx'
import Logo from './Logo.jsx'

const TYPES = [{ id: 'all', label: 'All' }, ...CATEGORIES]
const categoryLabel = Object.fromEntries(CATEGORIES.map(({ id, label }) => [id, label]))
const NEEDS = STATE_FEATURES.filter(feature => feature.rated !== false)

function Segments({ label, options, value, onChange }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.id}
          type="button"
          className={option.id === value ? 'seg__btn is-active' : 'seg__btn'}
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default function Overview({ view, change, openApp, toggleCompared }) {
  const group = VIEWS.find(({ id }) => id === view.view)
  const columns = group.features.filter(feature => feature.type === 'state')
  const shown = filterApps(apps, view)
  const [needsOpen, setNeedsOpen] = useState(view.need.length > 0)
  const toggleNeed = id =>
    change({ need: view.need.includes(id) ? view.need.filter(other => other !== id) : [...view.need, id] })

  return (
    <section className="section" aria-labelledby="overview">
      <div className="section__head">
        <h2 id="overview">All apps</h2>
        <p className="mono" role="status">{shown.length} of {apps.length}</p>
      </div>

      <div className="filters">
        <Segments label="Type" options={TYPES} value={view.type} onChange={type => change({ type })} />
        <details className="needs" open={needsOpen} onToggle={event => setNeedsOpen(event.currentTarget.open)}>
          <summary>Must have{view.need.length > 0 && ` (${view.need.length})`}</summary>
          <div className="chips" role="group" aria-label="Must have">
            {NEEDS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={view.need.includes(id) ? 'btn btn--primary' : 'btn'}
                aria-pressed={view.need.includes(id)}
                onClick={() => toggleNeed(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="hint">Only apps with a plain yes stay in the list.</p>
        </details>
      </div>

      <div className="tablehead">
        <Segments label="Columns" options={VIEWS} value={view.view} onChange={id => change({ view: id })} />
        <details className="legend">
          <summary>What the columns mean</summary>
          <dl>
            {columns.map(({ id, label, about }) => (
              <div key={id}>
                <dt>{label}</dt>
                <dd>{about}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>

      {shown.length === 0 ? (
        <div className="empty">
          <p>No app here has all of that.</p>
          <button type="button" className="textbutton" onClick={() => change({ type: 'all', need: [] })}>Clear filters</button>
        </div>
      ) : (
        <table className="table overview">
          <caption className="visually-hidden">{group.label}</caption>
          <thead>
            <tr>
              <th scope="col">App</th>
              {columns.map(({ id, label }) => <th key={id} scope="col">{label}</th>)}
              <th scope="col">Compare</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(app => {
              const isCompared = view.compare.includes(app.id)
              return (
                <tr key={app.id}>
                  <th scope="row">
                    <div className="app">
                      <Logo app={app} />
                      <div>
                        <button type="button" className="app__name" aria-haspopup="dialog" onClick={() => openApp(app.id)}>{app.name}</button>
                        <span className="app__type mono">{categoryLabel[app.category]}</span>
                        <p>{app.tagline}</p>
                        {app.status && <p className="app__status">{app.status}</p>}
                      </div>
                    </div>
                  </th>
                  {columns.map(feature => (
                    <td key={feature.id} data-label={feature.label}><Badge value={readState(app, feature)} /></td>
                  ))}
                  <td data-label="Compare">
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={isCompared}
                        disabled={!isCompared && view.compare.length >= MAX_COMPARED}
                        onChange={() => toggleCompared(app.id)}
                      />
                      <span className="visually-hidden">Compare {app.name}</span>
                    </label>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}
