import type { RefObject } from 'react'
import type { BookSlide } from './bookSlides'
import BookCover from './BookCover'
import BookRightPage from './BookRightPage'

interface Book3DProps {
  spreadRef: RefObject<HTMLDivElement>
  coverRef: RefObject<HTMLButtonElement>
  spineRef: RefObject<HTMLDivElement>
  contentRef: RefObject<HTMLDivElement>
  isOpen: boolean
  toggle: () => void
  slide: BookSlide
  slideIndex: number
  labels: string[]
  onSelectSlide: (index: number) => void
  onPrevious: () => void
  onNext: () => void
  reducedMotion: boolean
}

export default function Book3D({
  spreadRef,
  coverRef,
  spineRef,
  contentRef,
  isOpen,
  toggle,
  slide,
  slideIndex,
  labels,
  onSelectSlide,
  onPrevious,
  onNext,
  reducedMotion,
}: Book3DProps) {
  return (
    <div className="ab-stage">
      <div className="ab-ambient" aria-hidden="true" />
      <div ref={spreadRef} className="ab-spread">
        <BookRightPage
          slide={slide}
          slideIndex={slideIndex}
          labels={labels}
          contentRef={contentRef}
          spineRef={spineRef}
          onSelectSlide={onSelectSlide}
          onPrevious={onPrevious}
          onNext={onNext}
          reducedMotion={reducedMotion}
        />
        <BookCover coverRef={coverRef} isOpen={isOpen} onToggle={toggle} />
        <div className="ab-fold-shadow" aria-hidden="true" />
      </div>
      <div className="ab-stage-cue" aria-hidden="true">
        <span>SCROLL TO TURN</span>
        <span>↓</span>
      </div>
    </div>
  )
}
