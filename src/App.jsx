import { useCallback, useRef } from 'react'
import AppDialog from './components/AppDialog.jsx'
import Compare from './components/Compare.jsx'
import Layout from './components/Layout.jsx'
import Overview from './components/Overview.jsx'
import Tabs from './components/Tabs.jsx'
import { apps } from './data/apps.js'
import { useView } from './lib/useView.js'
import { MAX_COMPARED } from './lib/view.js'

export default function App() {
  const { view, change, openApp, closeApp } = useView()
  const bar = useRef(null)
  const panels = useRef(null)
  const compared = view.compare.map(id => apps.find(app => app.id === id))
  const opened = apps.find(app => app.id === view.app)

  const toggleCompared = useCallback(id => {
    const { compare } = view
    if (compare.includes(id)) change({ compare: compare.filter(other => other !== id) })
    else if (compare.length < MAX_COMPARED) change({ compare: [...compare, id] })
  }, [view, change])

  const openTab = tab => {
    change({ tab })
    // Far down one table, the other one would open in its middle.
    const covered = bar.current.offsetHeight - panels.current.getBoundingClientRect().top
    if (covered > 0) scrollBy(0, -covered)
  }

  return (
    <Layout>
      <Tabs ref={bar} tab={view.tab} counts={{ apps: apps.length, compare: compared.length }} onChange={openTab} />
      <div className="panels" ref={panels}>
        <div id="panel-apps" role="tabpanel" aria-labelledby="tab-apps" hidden={view.tab !== 'apps'}>
          <Overview view={view} change={change} openApp={openApp} toggleCompared={toggleCompared} />
        </div>
        <div id="panel-compare" role="tabpanel" aria-labelledby="tab-compare" hidden={view.tab !== 'compare'}>
          <Compare compared={compared} openApp={openApp} toggleCompared={toggleCompared} clear={() => change({ compare: [] })} />
        </div>
      </div>
      {opened && <AppDialog key={opened.id} app={opened} onClose={closeApp} />}
    </Layout>
  )
}
