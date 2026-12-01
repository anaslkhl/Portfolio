import { useEffect, useRef } from 'react'

export function useKineticReveal<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-kd-reveal]'))
    const show = (element: HTMLElement) => {
      element.dataset.kdVisible = 'true'
    }

    if (!enabled || typeof IntersectionObserver === 'undefined') {
      targets.forEach(show)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          show(entry.target as HTMLElement)
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    targets.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [enabled])

  return ref
}
