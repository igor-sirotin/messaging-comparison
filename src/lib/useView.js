import { useCallback, useEffect, useState } from 'react'
import { formatView, parseView } from './view.js'

const address = view => `${location.pathname}${location.search}${formatView(view)}`

/** The view in the address bar. Details get their own history entry, so Back closes them. */
export function useView() {
  const [view, setView] = useState(() => parseView(location.hash))

  useEffect(() => {
    const read = () => setView(parseView(location.hash))
    addEventListener('popstate', read)
    return () => removeEventListener('popstate', read)
  }, [])

  const change = useCallback(patch => {
    const next = { ...parseView(location.hash), ...patch }
    history.replaceState(history.state, '', address(next))
    setView(next)
  }, [])

  const openApp = useCallback(app => {
    const next = { ...parseView(location.hash), app }
    history.pushState({ opened: true }, '', address(next))
    setView(next)
  }, [])

  const closeApp = useCallback(() => {
    if (history.state?.opened) history.back()
    else change({ app: null })
  }, [change])

  return { view, change, openApp, closeApp }
}
