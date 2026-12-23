import { CATEGORIES } from '../data/categories.js'
import { GROUPS, readState, readText } from '../data/features.js'
import { useNote } from '../lib/useNote.js'
import Badge from './Badge.jsx'
import Logo from './Logo.jsx'
import Note from './Note.jsx'

const COLUMNS = GROUPS.flatMap(group =>
  group.features.map((feature, index) => ({ ...feature, className: index === 0 ? 'is-first' : undefined })))

/** A word or badge. The dotted line means that a click tells more. */
function Ask({ id, title, text, label, open, ask, children }) {
  if (!text) return children
  return (
    <button
      type="button"
      className="ask"
      aria-label={label}
      aria-expanded={open?.key === id}
      onClick={event => ask(event.currentTarget, { key: id, title, text })}
    >
      {children}
    </button>
  )
}

/** What a cell shows, the same in words, and the rest of the answer if there is any. */
function read(app, feature) {
  if (feature.type === 'state') {
    const value = readState(app, feature)
    return { shown: <Badge value={value} />, word: value.label, more: value.note }
  }
  const { short, full } = readText(app[feature.id])
  return { shown: <span className="word">{short}</span>, word: short, more: full === short ? '' : full }
}

function AppCell({ app, openApp, note, ask }) {
  const type = CATEGORIES.find(({ id }) => id === app.category)
  const status = app.status && readText(app.status)
  return (
    <div className="app">
      <Logo app={app} />
      <div>
        <button type="button" className="app__name" aria-haspopup="dialog" onClick={() => openApp(app.id)}>{app.name}</button>
        <div className="app__meta">
          <Ask id={`${app.id}-type`} title={`${app.name}: ${type.label.toLowerCase()}`} text={type.description} open={note} ask={ask}>
            <span className="word">{type.label}</span>
          </Ask>
          {status && (
            <Ask id={`${app.id}-status`} title={`${app.name}: good to know`} text={status.full} open={note} ask={ask}>
              <span className="word app__status">{status.short}</span>
            </Ask>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Table({ apps, openApp }) {
  const { note, ask } = useNote()
  return (
    <>
      <div className="box" tabIndex={0} role="region" aria-label="Comparison of messengers">
        <table className="table">
          <caption className="visually-hidden">Messengers and their answers</caption>
          <colgroup>
            <col className="col-app" />
            {COLUMNS.map(({ id, type }) => <col key={id} className={`col-${type}`} />)}
          </colgroup>
          <thead>
            <tr>
              <td />
              {GROUPS.map(({ id, label, features }) => (
                <th key={id} scope="colgroup" colSpan={features.length} className="is-first"><span className="label">{label}</span></th>
              ))}
            </tr>
            <tr>
              <th scope="col">Messenger</th>
              {COLUMNS.map(({ id, label, about, className }) => (
                <th key={id} scope="col" className={className}>
                  <Ask id={id} title={label} text={about} open={note} ask={ask}><span className="word">{label}</span></Ask>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {apps.map(app => (
              <tr key={app.id}>
                <th scope="row"><AppCell app={app} openApp={openApp} note={note} ask={ask} /></th>
                {COLUMNS.map(feature => {
                  const { shown, word, more } = read(app, feature)
                  return (
                    <td key={feature.id} className={feature.className}>
                      <Ask
                        id={`${app.id}-${feature.id}`}
                        title={`${app.name}: ${feature.label.toLowerCase()}`}
                        text={more}
                        label={`${word}. More on ${app.name}, ${feature.label}`}
                        open={note}
                        ask={ask}
                      >
                        {shown}
                      </Ask>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note note={note} />
    </>
  )
}
