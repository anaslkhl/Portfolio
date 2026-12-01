import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion'

export interface BookAnimationRefs {
  runwayRef: RefObject<HTMLDivElement>
  viewportRef: RefObject<HTMLDivElement>
  spreadRef: RefObject<HTMLDivElement>
  coverRef: RefObject<HTMLButtonElement>
  spineRef: RefObject<HTMLDivElement>
  contentRef: RefObject<HTMLDivElement>
  progressBarRef: RefObject<HTMLSpanElement>
  progressLabelRef: RefObject<HTMLSpanElement>
}

interface Controls {
  toggle: () => void
  returnToCover: () => void
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const mapRange = (value: number, inMin: number, inMax: number, outMin: number, outMax: number) => {
  const ratio = (clamp(value, inMin, inMax) - inMin) / (inMax - inMin)
  return outMin + ratio * (outMax - outMin)
}

export default function useBookScrollAnimation(refs: BookAnimationRefs) {
  const reduced = useReducedMotion()
  const reducedRef = useRef(reduced)
  const refsRef = useRef(refs)
  const controlsRef = useRef<Controls | null>(null)
  const openRef = useRef(false)
  const [isOpen, setIsOpen] = useState(false)

  refsRef.current = refs
  reducedRef.current = reduced

  useEffect(() => {
    const r = refsRef.current
    const mobileQuery = window.matchMedia('(max-width: 760px)')
    let isMobile = mobileQuery.matches
    let frame: number | undefined
    let lockUntil = 0
    let lastPercent = -1
    const target = { value: 0 }
    const current = { value: 0 }

    const getDistance = () => {
      const runway = r.runwayRef.current
      if (!runway) return 0
      const height = runway.getBoundingClientRect().height
      const viewportHeight = r.viewportRef.current?.getBoundingClientRect().height ?? window.innerHeight
      return Math.max(0, height - viewportHeight)
    }

    const runwayTop = () => {
      const runway = r.runwayRef.current
      return runway ? runway.getBoundingClientRect().top + window.scrollY : 0
    }

    const updateTarget = () => {
      const runway = r.runwayRef.current
      if (!runway) return
      const distance = getDistance()
      target.value = distance > 0 ? clamp(-runway.getBoundingClientRect().top / distance, 0, 1) : 0
    }

    const render = (p: number) => {
      const openAmount = 1 - clamp(mapRange(p, 0.82, 0.96, 0, 1), 0, 1)
      const face = p * openAmount
      const spreadOpen = mapRange(p, 0.06, 0.62, 0, 1) * openAmount
      const angle = mapRange(p, 0.06, 0.62, 0, -180) * openAmount

      if (r.spreadRef.current) {
        const x = isMobile ? 0 : -25 + 25 * spreadOpen
        const scale = 0.94 + 0.06 * spreadOpen
        r.spreadRef.current.style.transform = `translate3d(${x.toFixed(3)}%, 0, 0) scale(${scale.toFixed(4)})`
        r.spreadRef.current.style.setProperty('--ab-open', p.toFixed(4))
        r.spreadRef.current.style.setProperty('--ab-face', face.toFixed(4))
      }

      r.viewportRef.current?.style.setProperty('--ab-open', p.toFixed(4))

      if (r.coverRef.current) {
        r.coverRef.current.style.transform = `rotateY(${angle.toFixed(2)}deg)`
        if (isMobile) {
          const fade = mapRange(p, 0.32, 0.62, 1, 0) * openAmount
          r.coverRef.current.style.opacity = fade.toFixed(3)
          r.coverRef.current.style.pointerEvents = fade < 0.05 ? 'none' : 'auto'
        } else {
          r.coverRef.current.style.opacity = '1'
          r.coverRef.current.style.pointerEvents = 'auto'
        }
      }

      if (r.spineRef.current) {
        r.spineRef.current.style.opacity = (mapRange(p, 0.1, 0.55, 0, 0.85) * openAmount).toFixed(3)
      }

      if (r.contentRef.current) {
        const contentOpacity = mapRange(p, 0.44, 0.74, 0, 1) * openAmount
        const hidden = contentOpacity < 0.05
        r.contentRef.current.style.opacity = contentOpacity.toFixed(3)
        r.contentRef.current.style.transform = `translate3d(0, ${mapRange(p, 0.44, 0.74, 22, 0).toFixed(2)}px, 0)`
        r.contentRef.current.inert = hidden
        r.contentRef.current.setAttribute('aria-hidden', String(hidden))
      }

      const percent = Math.round(p * 100)
      if (percent !== lastPercent) {
        lastPercent = percent
        if (r.progressBarRef.current) r.progressBarRef.current.style.width = `${percent}%`
        if (r.progressLabelRef.current) r.progressLabelRef.current.textContent = `${percent}%`
      }

      const shouldBeOpen = p < 0.82 && p > (openRef.current ? 0.42 : 0.52)
      if (shouldBeOpen !== openRef.current) {
        openRef.current = shouldBeOpen
        setIsOpen(shouldBeOpen)
      }
    }

    const tick = () => {
      frame = undefined
      const diff = target.value - current.value
      if (Math.abs(diff) < 0.0002) {
        if (current.value !== target.value) {
          current.value = target.value
          render(current.value)
        }
        return
      }
      current.value += diff * (reducedRef.current ? 1 : 0.085)
      render(current.value)
      frame = requestAnimationFrame(tick)
    }

    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      updateTarget()
      schedule()
    }

    const onBreakpointChange = () => {
      isMobile = mobileQuery.matches
      updateTarget()
      current.value = target.value
      render(current.value)
    }

    const scrollToProgress = (progress: number) => {
      const distance = getDistance()
      lockUntil = performance.now() + (reducedRef.current ? 260 : 900)
      window.scrollTo({
        top: Math.max(0, runwayTop() + distance * progress),
        behavior: reducedRef.current ? 'auto' : 'smooth',
      })
    }

    controlsRef.current = {
      toggle: () => {
        if (performance.now() < lockUntil) return
        scrollToProgress(target.value > 0.5 ? 0 : 0.78)
      },
      returnToCover: () => scrollToProgress(0),
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    mobileQuery.addEventListener('change', onBreakpointChange)

    updateTarget()
    current.value = target.value
    render(current.value)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      mobileQuery.removeEventListener('change', onBreakpointChange)
      if (frame !== undefined) cancelAnimationFrame(frame)
      controlsRef.current = null
    }
  }, [])

  const toggle = useCallback(() => controlsRef.current?.toggle(), [])
  const returnToCover = useCallback(() => controlsRef.current?.returnToCover(), [])

  return { isOpen, toggle, returnToCover }
}
