import { useCallback } from 'react'
import AppDialog from './components/AppDialog.jsx'
import Compare from './components/Compare.jsx'
import Layout from './components/Layout.jsx'
import Overview from './components/Overview.jsx'
import { apps } from './data/apps.js'
import { useView } from './lib/useView.js'
import { MAX_COMPARED } from './lib/view.js'

export default function App() {
  const { view, change, openApp, closeApp } = useView()
  const compared = view.compare.map(id => apps.find(app => app.id === id))
  const opened = apps.find(app => app.id === view.app)

  const toggleCompared = useCallback(id => {
    const { compare } = view
    if (compare.includes(id)) change({ compare: compare.filter(other => other !== id) })
    else if (compare.length < MAX_COMPARED) change({ compare: [...compare, id] })
  }, [view, change])

  return (
    <Layout>
      <Overview view={view} change={change} openApp={openApp} toggleCompared={toggleCompared} />
      <Compare compared={compared} openApp={openApp} toggleCompared={toggleCompared} />
      {opened && <AppDialog key={opened.id} app={opened} onClose={closeApp} />}
    </Layout>
  )
}
