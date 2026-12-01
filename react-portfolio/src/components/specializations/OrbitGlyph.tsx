import type { OrbitType } from './types'

export default function OrbitGlyph({ type }: { type: OrbitType }) {
  if (type === 'network') {
    return (
      <svg aria-hidden="true" viewBox="0 0 200 200" className="kd-orbit-svg">
        <circle cx="100" cy="100" r="78" className="kd-orbit-ring" />
        <path d="M50 65 100 100 150 55M50 65l20 72M150 55l-10 82M70 137l70 0M100 100l-30 37M100 100l40 37" className="kd-orbit-line" />
        <circle cx="50" cy="65" r="5" className="kd-orbit-node" />
        <circle cx="150" cy="55" r="5" className="kd-orbit-node" />
        <circle cx="70" cy="137" r="5" className="kd-orbit-node" />
        <circle cx="140" cy="137" r="5" className="kd-orbit-node" />
        <circle cx="100" cy="100" r="9" className="kd-orbit-core" />
        <circle cx="100" cy="100" r="38" className="kd-orbit-satellite kd-orbit-cw" />
      </svg>
    )
  }

  if (type === 'compass') {
    return (
      <svg aria-hidden="true" viewBox="0 0 200 200" className="kd-orbit-svg">
        <circle cx="100" cy="100" r="78" className="kd-orbit-ring" />
        <circle cx="100" cy="100" r="52" className="kd-orbit-ring kd-orbit-ring--soft" />
        <path d="M100 22v26M100 152v26M22 100h26M152 100h26" className="kd-orbit-line" />
        <path d="M100 58 112 100 100 142 88 100 100 58Z" className="kd-orbit-needle" />
        <circle cx="100" cy="100" r="8" className="kd-orbit-core" />
        <circle cx="100" cy="100" r="66" className="kd-orbit-satellite kd-orbit-ccw" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="kd-orbit-svg">
      <circle cx="100" cy="100" r="78" className="kd-orbit-ring" />
      <circle cx="100" cy="100" r="52" className="kd-orbit-ring kd-orbit-ring--soft" />
      <circle cx="100" cy="100" r="26" className="kd-orbit-ring" />
      <path d="M100 22v34M100 144v34M22 100h34M144 100h34M45 45l24 24M131 131l24 24M155 45l-24 24M69 131l-24 24" className="kd-orbit-line" />
      <circle cx="100" cy="100" r="11" className="kd-orbit-core" />
      <circle cx="100" cy="100" r="64" className="kd-orbit-satellite kd-orbit-cw" />
      <circle cx="100" cy="100" r="40" className="kd-orbit-satellite kd-orbit-ccw kd-orbit-satellite--small" />
    </svg>
  )
}
