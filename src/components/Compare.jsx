import { useState } from 'react'
import { apps } from '../data/apps.js'
import { GROUPS } from '../data/features.js'
import { differs } from '../lib/filter.js'
import { MAX_COMPARED } from '../lib/view.js'
import Logo from './Logo.jsx'
import Value from './Value.jsx'

export default function Compare({ compared, openApp, toggleCompared, clear }) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)
  const full = compared.length >= MAX_COMPARED
  const canFilter = compared.length > 1
  const visible = feature => !(canFilter && onlyDifferences) || differs(compared, feature)
  const groups = GROUPS
    .map(group => ({ ...group, features: group.features.filter(visible) }))
    .filter(group => group.features.length > 0)

  return (
    <>
      <div className="picker">
        <p className="hint" role="status">
          {full
            ? `That is the most that fits: ${MAX_COMPARED} apps. Remove one to add another.`
            : `Pick up to ${MAX_COMPARED} apps. The address of this page keeps your choice, so you can share it.`}
        </p>
        <div className="chips" role="group" aria-label="Apps to compare">
          {apps.map(app => {
            const picked = compared.includes(app)
            return (
              <button
                key={app.id}
                type="button"
                className={picked ? 'btn btn--primary pick' : 'btn pick'}
                aria-pressed={picked}
                disabled={full && !picked}
                onClick={() => toggleCompared(app.id)}
              >
                <Logo app={app} size="small" />
                {app.name}
              </button>
            )
          })}
        </div>
        {compared.length > 0 && (
          <div className="actions">
            {canFilter && (
              <label className="check">
                <input type="checkbox" checked={onlyDifferences} onChange={() => setOnlyDifferences(!onlyDifferences)} />
                Only differences
              </label>
            )}
            <button type="button" className="textbutton" onClick={clear}>Remove all</button>
          </div>
        )}
      </div>

      {compared.length === 0 ? (
        <p className="empty">Nothing to compare yet. Pick an app above.</p>
      ) : (
        <table className="table sides">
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
                </th>
              ))}
            </tr>
          </thead>
          {compared.some(app => app.status) && (
            <tbody>
              <tr>
                <th scope="row">Know before you choose</th>
                {compared.map(app => <td key={app.id} data-label={app.name}>{app.status}</td>)}
              </tr>
            </tbody>
          )}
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
    </>
  )
}
