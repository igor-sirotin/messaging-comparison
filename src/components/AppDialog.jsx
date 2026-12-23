import { useLayoutEffect, useRef } from 'react'
import { CATEGORIES } from '../data/categories.js'
import { GROUPS, readText } from '../data/features.js'
import Logo from './Logo.jsx'
import Value from './Value.jsx'

const LISTS = [['Good', 'pros'], ['Bad', 'cons'], ['Single points of control', 'centralPoints']]

/** The native dialog brings focus handling, Escape and the inert page behind it. */
export default function AppDialog({ app, onClose }) {
  const dialog = useRef(null)
  const pressedOutside = useRef(false)
  const category = CATEGORIES.find(({ id }) => id === app.category)

  // A layout effect closes the dialog while it is still in the page, which returns the focus.
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="dialog"
      aria-labelledby="app-name"
      onCancel={event => { event.preventDefault(); onClose() }}
      // A drag that starts inside, such as selecting text, must not close it.
      onPointerDown={event => { pressedOutside.current = event.target === dialog.current }}
      onClick={event => { if (pressedOutside.current && event.target === dialog.current) onClose() }}
    >
      <article className="dialog__body">
        <header className="dialog__head">
          <Logo app={app} size="large" />
          <div>
            <h2 id="app-name">{app.name}</h2>
            <p>{app.tagline}</p>
          </div>
          <button type="button" className="btn" onClick={onClose}>Close</button>
        </header>

        {app.status && <p className="notice">{readText(app.status).full}</p>}
        <p className="dialog__type"><strong>{category.label}.</strong> {category.description}</p>

        <div className="lists">
          {LISTS.map(([title, key]) => (
            <section key={key}>
              <h3>{title}</h3>
              <ul>{app[key].map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>

        {GROUPS.map(group => (
          <section key={group.id} className="facts">
            <h3 className="label">{group.label}</h3>
            <dl>
              {group.features.map(feature => (
                <div key={feature.id}>
                  <dt>{feature.label}</dt>
                  <dd><Value app={app} feature={feature} /></dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <section className="facts">
          <h3 className="label">Sources</h3>
          <ul className="sources">
            {app.sources.map(([title, href]) => <li key={href}><a href={href}>{title}</a></li>)}
          </ul>
          <p className="hint">Checked on <span className="mono">{app.checked}</span></p>
        </section>
      </article>
    </dialog>
  )
}
