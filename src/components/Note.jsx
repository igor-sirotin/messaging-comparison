import { useLayoutEffect, useRef, useState } from 'react'

const GAP = 8
const EDGE = 16

/** Below the word it explains, or above when there is no room, and never outside the window. */
function place({ width, height }, word) {
  const room = document.documentElement
  const below = word.bottom + GAP
  return {
    left: Math.max(EDGE, Math.min(word.left, room.clientWidth - width - EDGE)),
    top: below + height > room.clientHeight ? Math.max(GAP, word.top - height - GAP) : below,
  }
}

/** The region is always in the page, so that screen readers announce what appears in it. */
export default function Note({ note }) {
  const element = useRef(null)
  const [position, setPosition] = useState(null)

  useLayoutEffect(() => {
    if (note) setPosition(place(element.current.getBoundingClientRect(), note.box))
  }, [note])

  return (
    <div role="status">
      {note && (
        <div className="note" ref={element} style={position}>
          <strong>{note.title}</strong>
          <p>{note.text}</p>
        </div>
      )}
    </div>
  )
}
