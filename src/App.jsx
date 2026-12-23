import AppDialog from './components/AppDialog.jsx'
import Controls from './components/Controls.jsx'
import Layout from './components/Layout.jsx'
import Table from './components/Table.jsx'
import { apps } from './data/apps.js'
import { filterApps } from './lib/filter.js'
import { useView } from './lib/useView.js'

export default function App() {
  const { view, change, openApp, closeApp } = useView()
  const shown = filterApps(apps, view)
  const opened = apps.find(app => app.id === view.app)

  return (
    <Layout>
      <Controls view={view} change={change} count={shown.length} />
      {shown.length > 0
        ? <Table apps={shown} openApp={openApp} />
        : <p className="empty">{view.apps.length > 0 ? 'None of the picked messengers has all of that.' : 'Pick a messenger above.'}</p>}
      {opened && <AppDialog key={opened.id} app={opened} onClose={closeApp} />}
    </Layout>
  )
}
