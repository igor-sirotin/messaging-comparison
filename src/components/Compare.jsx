import { useState } from 'react'
import { apps } from '../data/apps.js'
import { GROUPS } from '../data/features.js'
import { differs } from '../lib/filter.js'
import { MAX_COMPARED } from '../lib/view.js'
import Logo from './Logo.jsx'
import Value from './Value.jsx'

/** A button adds the app: on Windows a closed select changes with every arrow key. */
function AddApp({ options, onAdd }) {
  const [choice, setChoice] = useState('')
  const add = () => {
    onAdd(choice)
    setChoice('')
  }
  return (
    <div className="select">
      <select aria-label="App to add" value={choice} onChange={event => setChoice(event.target.value)}>
        <option value="" disabled>Choose an app</option>
        {options.map(app => <option key={app.id} value={app.id}>{app.name}</option>)}
      </select>
      <button type="button" className="btn" disabled={!choice} onClick={add}>Add</button>
    </div>
  )
}

export default function Compare({ compared, openApp, toggleCompared }) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)
  const others = apps.filter(app => !compared.includes(app))
  const canFilter = compared.length > 1
  const visible = feature => !(canFilter && onlyDifferences) || differs(compared, feature)
  const groups = GROUPS
    .map(group => ({ ...group, features: group.features.filter(visible) }))
    .filter(group => group.features.length > 0)

  return (
    <section className="section" id="side-by-side" aria-labelledby="compare">
      <div className="section__head">
        <div>
          <h2 id="compare">Side by side</h2>
          <p>Up to {MAX_COMPARED} apps. The address of this page keeps your choice, so you can share it.</p>
        </div>
        <div className="actions">
          {compared.length < MAX_COMPARED && (
            <AddApp options={others} onAdd={toggleCompared} />
          )}
          {canFilter && (
            <button
              type="button"
              className={onlyDifferences ? 'btn btn--primary' : 'btn'}
              aria-pressed={onlyDifferences}
              onClick={() => setOnlyDifferences(!onlyDifferences)}
            >
              Only differences
            </button>
          )}
        </div>
      </div>

      {compared.length === 0 ? (
        <p className="empty">Nothing to compare yet. Add an app here or tick one in the table above.</p>
      ) : (
        <table className={`table sides sides--${compared.length}`}>
          <caption className="visually-hidden">Side by side</caption>
          <thead>
            <tr>
              <td />
              {compared.map(app => (
                <th key={app.id} scope="col">
                  <div className="sides__app">
                    <Logo app={app} />
                    <button type="button" className="app__name" aria-haspopup="dialog" onClick={() => openApp(app.id)}>{app.name}</button>
                    <button type="button" className="textbutton" aria-label={`Remove ${app.name}`} onClick={() => toggleCompared(app.id)}>Remove</button>
                  </div>
                  {app.status && <p className="sides__status">{app.status}</p>}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map(group => (
            <tbody key={group.id}>
              <tr className="sides__group">
                <th scope="rowgroup" colSpan={compared.length + 1}><span className="label">{group.label}</span></th>
              </tr>
              {group.features.map(feature => (
                <tr key={feature.id}>
                  <th scope="row">{feature.label}</th>
                  {compared.map(app => (
                    <td key={app.id} data-label={app.name}><Value app={app} feature={feature} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      )}
    </section>
  )
}
