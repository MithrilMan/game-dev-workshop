import { useEffect, useRef } from 'react'

// Sticky panels must leave every control reachable through ordinary page scrolling.
export function useLessonPanel(enabled = true) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!enabled) return
    const el = panel.current!
    const fit = () => {
      const header = parseFloat(getComputedStyle(el).getPropertyValue('--bar'))
      el.toggleAttribute('data-fits', el.offsetHeight + header + 16 <= window.innerHeight)
    }
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    window.addEventListener('resize', fit)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [enabled])
  return panel
}
