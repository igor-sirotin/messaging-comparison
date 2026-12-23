import { useState } from 'react'
import { apps } from '../data/apps.js'
import { STATE_FEATURES } from '../data/features.js'
import { toggle } from '../lib/filter.js'
import { PRESETS, presetOf } from '../lib/presets.js'
import Logo from './Logo.jsx'

export default function Controls({ view, change, count }) {
  const [needsOpen, setNeedsOpen] = useState(view.need.length > 0)
  const active = presetOf(view.apps)
  const isFiltered = view.apps.length > 0 || view.need.length > 0

  return (
    <div className="controls">
      <div className="chips" role="group" aria-label="Messengers to show">
        {apps.map(app => (
          <button
            key={app.id}
            type="button"
            className={view.apps.includes(app.id) ? 'btn btn--primary pick' : 'btn pick'}
            aria-pressed={view.apps.includes(app.id)}
            onClick={() => change({ apps: toggle(view.apps, app.id) })}
          >
            <Logo app={app} size="small" />
            {app.name}
          </button>
        ))}
      </div>

      <div className="filters">
        <div className="seg" role="group" aria-label="Pick by type">
          {PRESETS.map(preset => (
            <button
              key={preset.id}
              type="button"
              className={preset === active ? 'seg__btn is-active' : 'seg__btn'}
              aria-pressed={preset === active}
              onClick={() => change({ apps: preset.apps })}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="disclosure"
          aria-expanded={needsOpen}
          aria-controls="needs"
          onClick={() => setNeedsOpen(!needsOpen)}
        >
          Must have{view.need.length > 0 && ` (${view.need.length})`}
        </button>
        <div className="filters__count">
          {isFiltered && <button type="button" className="textbutton" onClick={() => change({ apps: [], need: [] })}>Show all</button>}
          <p className="mono" role="status">{count} of {apps.length}</p>
        </div>
      </div>

      <div id="needs" className="needs" hidden={!needsOpen}>
        <div className="chips" role="group" aria-label="Must have">
          {STATE_FEATURES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={view.need.includes(id) ? 'btn btn--primary' : 'btn'}
              aria-pressed={view.need.includes(id)}
              onClick={() => change({ need: toggle(view.need, id) })}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="hint">Messengers that answer "Yes" or "Partly" stay in the table.</p>
      </div>
    </div>
  )
}
