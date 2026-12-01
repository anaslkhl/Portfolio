import { useCallback, useMemo, useRef, useState } from 'react'
import Book3D from './Book3D'
import useReducedMotion from '../../hooks/useReducedMotion'
import useBookScrollAnimation from './useBookScrollAnimation'
import type { BookAnimationRefs } from './useBookScrollAnimation'
import { bookSlides, SLIDE_COUNT } from './bookSlides'
import './about-section.css'

const SLIDE_LABELS = bookSlides.map((slide) => slide.label)

export default function AboutSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const runwayRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const spreadRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLButtonElement>(null)
  const spineRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLSpanElement>(null)
  const progressLabelRef = useRef<HTMLSpanElement>(null)
  const reducedMotion = useReducedMotion()

  const refs = useMemo<BookAnimationRefs>(
    () => ({ runwayRef, viewportRef, spreadRef, coverRef, spineRef, contentRef, progressBarRef, progressLabelRef }),
    [],
  )

  const { isOpen, toggle, returnToCover } = useBookScrollAnimation(refs)

  const selectSlide = useCallback((index: number) => {
    setActiveSlide((index + SLIDE_COUNT) % SLIDE_COUNT)
  }, [])

  const previousSlide = useCallback(() => {
    setActiveSlide((current) => (current - 1 + SLIDE_COUNT) % SLIDE_COUNT)
  }, [])

  const nextSlide = useCallback(() => {
    setActiveSlide((current) => (current + 1) % SLIDE_COUNT)
  }, [])

  return (
    <div className="about-section" id="about">
      <header className="ab-intro">
        <div className="ab-intro-glow" aria-hidden="true" />
        <p className="ab-intro-eyebrow">PORTFOLIO ARCHIVE · EDITION I</p>
        <h1>Anas Lakhal</h1>
        <p className="ab-intro-subtitle">Full Stack Developer · Software Architecture &amp; Web Craft</p>
        <p className="ab-intro-scroll">
          SCROLL TO OPEN DOSSIER <span aria-hidden="true">↓</span>
        </p>
      </header>

      <section ref={runwayRef} className="ab-runway" aria-label="Interactive 3D dossier">
        <div ref={viewportRef} className="ab-viewport">
          <div className="ab-topbar">
            <p className="ab-topbar-label">ABOUT <span>/</span> DOSSIER 01</p>
            <button type="button" className="ab-toggle" aria-pressed={isOpen} onClick={toggle}>
              <span>{isOpen ? 'CLOSE BOOK' : 'OPEN BOOK'}</span>
              <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
          </div>

          <Book3D
            spreadRef={spreadRef}
            coverRef={coverRef}
            spineRef={spineRef}
            contentRef={contentRef}
            isOpen={isOpen}
            toggle={toggle}
            slide={bookSlides[activeSlide]}
            slideIndex={activeSlide}
            labels={SLIDE_LABELS}
            onSelectSlide={selectSlide}
            onPrevious={previousSlide}
            onNext={nextSlide}
            reducedMotion={reducedMotion}
          />

          <div className="ab-statusbar">
            <p className="ab-hint">
              {isOpen ? 'DOSSIER 01 OPEN · USE ARROWS TO BROWSE PAGES' : 'SCROLL OR CLICK BOOK TO INSPECT'}
            </p>
            <div className="ab-progress" aria-hidden="true">
              <span className="ab-progress-label">DOSSIER SCRUB</span>
              <span className="ab-progress-track"><span ref={progressBarRef} className="ab-progress-bar" /></span>
              <span ref={progressLabelRef} className="ab-progress-value">0%</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="ab-outro">
        <span className="ab-outro-rule" aria-hidden="true" />
        <p>END OF DOSSIER 01 · SCROLL UP TO CLOSE</p>
        <button type="button" className="ab-return" onClick={returnToCover}>RETURN TO COVER ↑</button>
      </footer>
    </div>
  )
}
