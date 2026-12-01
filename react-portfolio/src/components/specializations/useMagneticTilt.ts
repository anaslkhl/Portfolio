import { useEffect, useRef } from 'react'

export function useMagneticTilt<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (!enabled) {
      element.style.setProperty('--kd-mx', '0')
      element.style.setProperty('--kd-my', '0')
      element.style.setProperty('--kd-rx', '0deg')
      element.style.setProperty('--kd-ry', '0deg')
      return
    }

    let frame = 0
    let x = 0
    let y = 0

    const apply = () => {
      frame = 0
      element.style.setProperty('--kd-mx', `${(x * 0.5 + 0.5) * 100}%`)
      element.style.setProperty('--kd-my', `${(y * 0.5 + 0.5) * 100}%`)
      element.style.setProperty('--kd-rx', `${-y * 11}deg`)
      element.style.setProperty('--kd-ry', `${x * 13}deg`)
    }

    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(apply)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const rect = element.getBoundingClientRect()
      x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      queue()
    }

    const onPointerLeave = () => {
      x = 0
      y = 0
      queue()
    }

    element.addEventListener('pointermove', onPointerMove)
    element.addEventListener('pointerleave', onPointerLeave)

    return () => {
      element.removeEventListener('pointermove', onPointerMove)
      element.removeEventListener('pointerleave', onPointerLeave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [enabled])

  return ref
}
