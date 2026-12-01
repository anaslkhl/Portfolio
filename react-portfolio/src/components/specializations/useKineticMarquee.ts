import { useCallback, useEffect, useRef, type RefObject } from 'react'

interface MarqueeRefs {
  first: RefObject<HTMLDivElement>
  second: RefObject<HTMLDivElement>
  readout: RefObject<HTMLSpanElement>
}

export function useKineticMarquee(refs: MarqueeRefs, enabled: boolean) {
  const pausedRef = useRef(false)

  useEffect(() => {
    const first = refs.first.current
    const second = refs.second.current
    if (!first || !second) return

    const position = { first: 0, second: 0 }
    let boost = 0
    let velocity = 0
    let lastScroll = window.scrollY
    let frame = 0
    let previous = performance.now()

    const onScroll = () => {
      const current = window.scrollY
      velocity += Math.abs(current - lastScroll)
      lastScroll = current
    }

    const tick = (now: number) => {
      const delta = Math.min((now - previous) / 16.67, 3)
      previous = now
      boost = Math.min(boost + velocity * 0.14, 14)
      velocity = 0
      boost *= Math.pow(0.92, delta)
      const speed = 1 + boost * 0.42

      if (refs.readout.current) {
        refs.readout.current.textContent = `${speed.toFixed(1)}×`
      }

      if (!pausedRef.current) {
        const width = first.scrollWidth / 3
        const step = 0.65 * speed * delta
        position.first -= step
        position.second += step * 0.92
        if (width > 0) {
          if (position.first <= -width) position.first += width
          if (position.second >= 0) position.second -= width
        }
        first.style.transform = `translate3d(${position.first}px, 0, 0)`
        second.style.transform = `translate3d(${position.second}px, 0, 0)`
      }

      frame = window.requestAnimationFrame(tick)
    }

    if (!enabled) {
      first.style.transform = 'translate3d(0, 0, 0)'
      second.style.transform = 'translate3d(0, 0, 0)'
      if (refs.readout.current) refs.readout.current.textContent = '1.0×'
      return
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    frame = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
      first.style.transform = 'translate3d(0, 0, 0)'
      second.style.transform = 'translate3d(0, 0, 0)'
    }
  }, [enabled, refs.first, refs.readout, refs.second])

  return useCallback((paused: boolean) => {
    pausedRef.current = paused
  }, [])
}
