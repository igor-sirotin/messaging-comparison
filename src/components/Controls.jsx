import { useEffect, useId, useRef } from 'react'
import { apps } from '../data/apps.js'
import { STATE_FEATURES } from '../data/features.js'
import { hasAll, toggle } from '../lib/filter.js'
import { PRESETS, presetOf } from '../lib/presets.js'
import { APP_IDS, DEFAULTS, formatView, NEED_IDS } from '../lib/view.js'
import Logo from './Logo.jsx'

/** A filter with its name on the left. On phones its choices are one line that scrolls sideways. */
function Row({ label, className, children }) {
  const id = useId()
  const line = useRef(null)

  // A link can pick something that is past the edge on a phone.
  useEffect(() => {
    const first = line.current.querySelector('[aria-pressed="true"]')
    if (!first) return
    const edge = line.current.getBoundingClientRect()
    const choice = first.getBoundingClientRect()
    const gutter = parseFloat(getComputedStyle(line.current).paddingLeft)
    if (choice.right > edge.right) line.current.scrollLeft = choice.left - edge.left - gutter
  }, [])

  return (
    <div className="filter">
      <h2 className="label" id={id}>{label}</h2>
      <div className="filter__line" ref={line}>
        <div className={className} role="group" aria-labelledby={id}>{children}</div>
      </div>
    </div>
  )
}

function Choice({ className, on, children, ...rest }) {
  return <button type="button" className={className} aria-pressed={on} {...rest}>{children}</button>
}

export default function Controls({ view, change, count }) {
  const active = presetOf(view.apps)
  const ruledOut = apps.filter(app => !hasAll(app, view.need))
  const isFiltered = formatView({ ...view, app: null }) !== ''

  return (
    <div className="filters">
      <Row label="Messengers" className="chips">
        {apps.map(app => {
          const on = view.apps.includes(app.id)
          const out = ruledOut.includes(app)
          return (
            <Choice
              key={app.id}
              on={on}
              className={`btn pick ${on ? 'btn--primary' : ''} ${out ? 'is-out' : ''}`}
              aria-label={out ? `${app.name}, no "Yes" or "Partly" for a must-have` : undefined}
              onClick={() => change({ apps: toggle(APP_IDS, view.apps, app.id) })}
            >
              <Logo app={app} size="small" />
              <span>{app.name}</span>
            </Choice>
          )
        })}
      </Row>

      <Row label="Type" className="seg">
        {PRESETS.map(preset => (
          <Choice
            key={preset.id}
            on={preset === active}
            className={`seg__btn ${preset === active ? 'is-active' : ''}`}
            onClick={() => change({ apps: preset.apps })}
          >
            {preset.label}
          </Choice>
        ))}
      </Row>

      <Row label="Must have" className="chips">
        {STATE_FEATURES.map(({ id, label }) => {
          const on = view.need.includes(id)
          return (
            <Choice
              key={id}
              on={on}
              className={`btn ${on ? 'btn--primary' : ''}`}
              onClick={() => change({ need: toggle(NEED_IDS, view.need, id) })}
            >
              {label}
            </Choice>
          )
        })}
      </Row>

      <div className="result">
        <p role="status">
          {count} of {apps.length} messengers
          {ruledOut.length > 0 && <>, {ruledOut.length} shaded<span className="result__why">: no "Yes" or "Partly" for a must-have</span></>}
        </p>
        {isFiltered && (
          <button type="button" className="textbutton" onClick={() => change({ apps: DEFAULTS.apps, need: DEFAULTS.need })}>
            Show all
          </button>
        )}
      </div>
    </div>
  )
}
