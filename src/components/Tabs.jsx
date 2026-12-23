import { TABS } from '../lib/view.js'

/** Lucide glyphs: table-2 and columns-3. */
const ICONS = {
  apps: 'M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18',
  compare: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18M15 3v18',
}

/** The arrow keys move between tabs, Tab goes on into the panel. */
export default function Tabs({ ref, tab, counts, onChange }) {
  const onKeyDown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const from = TABS.findIndex(({ id }) => id === tab)
    const to = { ArrowRight: from + 1, ArrowLeft: from - 1, Home: 0, End: TABS.length - 1 }[event.key]
    if (to === undefined) return
    event.preventDefault()
    const next = TABS.at(to % TABS.length).id
    onChange(next)
    document.getElementById(`tab-${next}`).focus()
  }

  return (
    <div className="tabs" ref={ref}>
      <div className="tabs__list" role="tablist" aria-label="View" onKeyDown={onKeyDown}>
        {TABS.map(({ id, label, about }) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            className="tab"
            aria-selected={id === tab}
            aria-controls={`panel-${id}`}
            tabIndex={id === tab ? 0 : -1}
            onClick={() => onChange(id)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[id]} /></svg>
            <span className="tab__label">{label}</span>
            <span className="tab__count">{counts[id]}</span>
            <span className="tab__about">{about}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
