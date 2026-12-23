import { useCallback, useEffect, useState } from 'react'

/** The one open note: its key, title and text, and the word it belongs to with its place in the window. */
export function useNote() {
  const [note, setNote] = useState(null)
  const word = note?.element

  useEffect(() => {
    if (!word) return
    const close = () => setNote(null)
    // A click on the word itself closes the note too, but in ask().
    const closeOutside = event => { if (!word.contains(event.target) && !event.target.closest?.('.note')) close() }
    const closeOnEscape = event => { if (event.key === 'Escape') close() }
    addEventListener('pointerdown', closeOutside)
    addEventListener('focusin', closeOutside)
    addEventListener('keydown', closeOnEscape)
    addEventListener('scroll', close, true)
    addEventListener('resize', close)
    return () => {
      removeEventListener('pointerdown', closeOutside)
      removeEventListener('focusin', closeOutside)
      removeEventListener('keydown', closeOnEscape)
      removeEventListener('scroll', close, true)
      removeEventListener('resize', close)
    }
  }, [word])

  const ask = useCallback((element, next) => {
    const box = element.getBoundingClientRect()
    setNote(open => (open?.key === next.key ? null : { ...next, element, box }))
  }, [])

  return { note, ask }
}
