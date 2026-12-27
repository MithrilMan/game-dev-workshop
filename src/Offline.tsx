import { useRef, useState } from 'react'
import { Download, WifiOff, X } from 'lucide-react'

type Inventory = { missing: string[]; bytes: number; total: number }

async function inventory(): Promise<Inventory> {
  if (!navigator.serviceWorker?.controller)
    throw new Error('Offline mode is not ready yet. Connect and reload the page to try again.')
  const channel = new MessageChannel()
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      channel.port1.close()
      reject(new Error('Could not inspect offline artwork. Reload and try again.'))
    }, 5000)
    channel.port1.onmessage = (event) => {
      clearTimeout(timer)
      channel.port1.close()
      resolve(event.data)
    }
    navigator.serviceWorker.controller!.postMessage({ type: 'art-status' }, [channel.port2])
  })
}

export function Offline() {
  const dialog = useRef<HTMLDialogElement>(null)
  const task = useRef<AbortController | null>(null)
  const [info, setInfo] = useState<Inventory>()
  const [done, setDone] = useState(0)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  async function refresh(note = '') {
    setMessage(note)
    setInfo(undefined)
    try {
      setInfo(await inventory())
    } catch (e) {
      setMessage((e as Error).message)
    }
  }
  async function download() {
    if (!info || task.current) return
    const controller = new AbortController()
    task.current = controller
    setSaving(true)
    setMessage('')
    setDone(0)
    let cursor = 0,
      note = ''
    async function next(paths: string[]) {
      while (cursor < paths.length && !controller.signal.aborted) {
        const path = paths[cursor++]
        const response = await fetch(path + '?save', { signal: controller.signal, mode: 'same-origin' })
        if (!response.ok) throw new Error()
        await response.blob()
        setDone((value) => value + 1)
      }
    }
    try {
      await Promise.all(Array.from({ length: 4 }, () => next(info.missing)))
    } catch {
      if (!controller.signal.aborted)
        note = 'Download interrupted. Check your connection and free space, then try again.'
      controller.abort()
    } finally {
      task.current = null
      setSaving(false)
      await refresh(note || (controller.signal.aborted ? 'Stopped. Saved images are still available.' : ''))
    }
  }
  const remaining = info?.missing.length ?? 0
  return (
    <>
      <button
        className="offlineLink"
        onClick={() => {
          dialog.current?.showModal()
          void refresh()
        }}
      >
        <WifiOff aria-hidden="true" />
        Offline access
      </button>
      <dialog
        ref={dialog}
        className="offlineDialog"
        aria-labelledby="offline-title"
        onClose={() => task.current?.abort()}
      >
        <button className="icon" aria-label="Close offline access" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <h2 id="offline-title">Offline access</h2>
        <p>
          After setup, all lessons, diagrams and interactive examples work offline. Unopened illustrations use
          smaller previews. Full images are saved as you view them.
        </p>
        <div role="status">
          {message ||
            (!info
              ? 'Checking this browser…'
              : remaining === 0
                ? 'All full-size images are saved on this device.'
                : saving
                  ? 'Saving full-size images…'
                  : `${info.total - remaining} of ${info.total} full-size images saved`)}
        </div>
        {saving && <progress aria-label="Artwork download" value={done} max={remaining || 1} />}
        {saving ? (
          <button className="button" onClick={() => task.current?.abort()}>
            Stop download
          </button>
        ) : info && remaining > 0 ? (
          <button className="button" onClick={download}>
            <Download aria-hidden="true" />
            Save remaining images ({(info.bytes / 1000000).toFixed(1)} MB)
          </button>
        ) : null}
        <small>
          Keep this window open while saving. Your browser may clear stored data when space runs low. External
          sources and videos require a connection.
        </small>
      </dialog>
    </>
  )
}
