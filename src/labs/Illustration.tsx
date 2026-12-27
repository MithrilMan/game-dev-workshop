import { useRef, useState } from 'react'
import { Expand, Shrink } from 'lucide-react'
import { Diagram } from '../Diagram'
import { plates } from '../illustrations'

// Keep the original SVG and slider in the document so the current settings
// and the article's share link are preserved while inspecting the pair.
export function Illustration({ id }: { id: number }) {
  const host = useRef<HTMLDivElement>(null)
  const pair = useRef<HTMLDivElement>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  if (!plates[id]) return null
  function enlarge() {
    const target = modal.current!
    const content = pair.current!
    host.current!.style.minHeight = host.current!.offsetHeight + 'px'
    target.append(content)
    setOpen(true)
    target.showModal()
    openButton.current!.focus()
  }
  return (
    <div ref={host} className="visualPair">
      <div ref={pair}>
        <div className="figureHead">
          <span>Visual breakdown</span>
          <button ref={openButton} onClick={() => (open ? modal.current!.close() : enlarge())}>
            {open ? (
              <>
                <Shrink />
                Close
              </>
            ) : (
              <>
                <Expand />
                Enlarge
              </>
            )}
          </button>
        </div>
        <Diagram id={id} />
      </div>
      <dialog
        aria-label="Visual breakdown"
        ref={modal}
        onClose={() => {
          host.current!.prepend(pair.current!)
          host.current!.style.minHeight = ''
          setOpen(false)
          openButton.current!.focus({ preventScroll: true })
        }}
      />
    </div>
  )
}
