import type { RefObject } from 'react'
import BookLeftPage from './BookLeftPage'

interface BookCoverProps {
  coverRef: RefObject<HTMLButtonElement>
  isOpen: boolean
  onToggle: () => void
}

export default function BookCover({ coverRef, isOpen, onToggle }: BookCoverProps) {
  return (
    <button
      ref={coverRef}
      type="button"
      className="ab-cover"
      aria-label={isOpen ? 'Close book cover' : 'Open book cover'}
      aria-pressed={isOpen}
      title="Click or scroll to open/close dossier"
      onClick={onToggle}
    >
      <span className="ab-cover-face ab-cover-front">
        <span className="ab-cover-spine" aria-hidden="true" />
        <span className="ab-cover-groove" aria-hidden="true" />

        <svg className="ab-filigree" viewBox="0 0 400 560" fill="none" aria-hidden="true" preserveAspectRatio="none">
          <defs>
            <linearGradient id="abFiligree" x1="0" y1="0" x2="400" y2="560" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2DFB6" />
              <stop offset="35%" stopColor="#C6A87C" />
              <stop offset="70%" stopColor="#8C6B3B" />
              <stop offset="100%" stopColor="#E7D0A3" />
            </linearGradient>
          </defs>

          <rect x="14" y="14" width="372" height="532" stroke="url(#abFiligree)" strokeWidth="1.4" strokeOpacity="0.85" />
          <rect x="21" y="21" width="358" height="518" stroke="url(#abFiligree)" strokeWidth="0.6" strokeOpacity="0.55" />

          <g stroke="url(#abFiligree)" strokeWidth="1.2" strokeLinecap="round">
            <path d="M200 28 C190 48, 165 55, 145 45 C130 38, 138 22, 152 28 C164 33, 158 48, 145 48" />
            <path d="M200 28 C210 48, 235 55, 255 45 C270 38, 262 22, 248 28 C236 33, 242 48, 255 48" />
            <path d="M200 24 L200 66" />
            <path d="M188 42 C194 35, 206 35, 212 42" />
            <circle cx="200" cy="73" r="2.5" fill="url(#abFiligree)" />
            <path d="M125 34 C95 34, 65 48, 46 76 C35 92, 46 108, 60 98 C72 90, 62 74, 48 82" />
            <path d="M275 34 C305 34, 335 48, 354 76 C365 92, 354 108, 340 98 C328 90, 338 74, 352 82" />
            <path d="M92 52 C112 72, 142 74, 166 58" strokeOpacity="0.7" />
            <path d="M308 52 C288 72, 258 74, 234 58" strokeOpacity="0.7" />
          </g>

          <g stroke="url(#abFiligree)" strokeWidth="1">
            <path d="M30 140 L30 420" strokeOpacity="0.6" />
            <path d="M370 140 L370 420" strokeOpacity="0.6" />
            <polygon points="30,272 36,280 30,288 24,280" fill="url(#abFiligree)" />
            <polygon points="370,272 376,280 370,288 364,280" fill="url(#abFiligree)" />
            <path d="M30 250 C42 262, 42 298, 30 310" />
            <path d="M370 250 C358 262, 358 298, 370 310" />
          </g>

          <g stroke="url(#abFiligree)" strokeWidth="1.2" strokeLinecap="round">
            <path d="M200 532 C190 512, 165 505, 145 515 C130 522, 138 538, 152 532 C164 527, 158 512, 145 512" />
            <path d="M200 532 C210 512, 235 505, 255 515 C270 522, 262 538, 248 532 C236 527, 242 512, 255 512" />
            <path d="M200 536 L200 494" />
            <circle cx="200" cy="487" r="2.5" fill="url(#abFiligree)" />
            <path d="M125 526 C95 526, 65 512, 46 484 C35 468, 46 452, 60 462 C72 470, 62 486, 48 478" />
            <path d="M275 526 C305 526, 335 512, 354 484 C365 468, 354 452, 340 462 C328 470, 338 486, 352 478" />
          </g>
        </svg>

        <span className="ab-cover-type">
          <span className="ab-cover-the">THE</span>
          <span className="ab-cover-divider" aria-hidden="true">
            <span /><span /><span />
          </span>
          <span className="ab-cover-name">ANAS<br />LAKHAL</span>
          <span className="ab-cover-of">OF</span>
          <span className="ab-cover-production">PRODUCTION</span>
          <span className="ab-cover-underline" aria-hidden="true" />
          <span className="ab-cover-volume">VOL. I · ARCHIVE</span>
        </span>
      </span>

      <BookLeftPage />
    </button>
  )
}
