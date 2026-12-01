import type { RefObject } from 'react'
import type { BookSlide } from './bookSlides'
import portrait from '../../assets/images/portrait.png'
import resume from '../../assets/cv/Anas Lakhal - CV Français Java Full Stack.pdf'
import BookPagination from './BookPagination'

interface BookRightPageProps {
  slide: BookSlide
  slideIndex: number
  labels: string[]
  contentRef: RefObject<HTMLDivElement>
  spineRef: RefObject<HTMLDivElement>
  onSelectSlide: (index: number) => void
  onPrevious: () => void
  onNext: () => void
  reducedMotion: boolean
}

function SlideBody({ slide }: { slide: BookSlide }) {
  switch (slide.kind) {
    case 'prose':
      return <p className="ab-slide-copy">{slide.description}</p>
    case 'stack':
      return (
        <dl className="ab-stack">
          {slide.groups.map((group) => (
            <div className="ab-stack-row" key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      )
    case 'milestones':
      return (
        <>
          <ul className="ab-milestones">
            {slide.items.map((item) => (
              <li key={item.name}>
                <span className="ab-milestone-name">{item.name}</span>
                <span className="ab-milestone-detail">{item.detail}</span>
              </li>
            ))}
          </ul>
          <p className="ab-milestone-note">{slide.footnote}</p>
        </>
      )
  }
}

export default function BookRightPage({
  slide,
  slideIndex,
  labels,
  contentRef,
  spineRef,
  onSelectSlide,
  onPrevious,
  onNext,
  reducedMotion,
}: BookRightPageProps) {
  return (
    <article className="ab-page ab-page--right" aria-label="Editorial dossier, page 02">
      <div ref={spineRef} className="ab-spine-shadow" aria-hidden="true" />
      <figure className="ab-mobile-portrait">
        <img src={portrait} alt="Anas Lakhal" draggable={false} />
        <figcaption>FULL STACK DEVELOPER · YOUCODE · UM6P</figcaption>
      </figure>

      <div ref={contentRef} className="ab-right-content">
        <div className="ab-right-content__inner">
          <div
            key={slideIndex}
            className={`ab-slide-body ${reducedMotion ? '' : 'ab-slide-body--enter'}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="ab-slide-eyebrow">{slide.label}</p>
            <h2 className="ab-slide-title">{slide.title}</h2>
            <div className="ab-slide-rule-row">
              <span className="ab-slide-rule" aria-hidden="true" />
              <div className="ab-slide-main">
                <SlideBody slide={slide} />
              </div>
            </div>
            <blockquote className="ab-quote">{slide.quote}</blockquote>
          </div>

          <div className="ab-slide-actions">
            <BookPagination
              labels={labels}
              active={slideIndex}
              onSelect={onSelectSlide}
              onPrevious={onPrevious}
              onNext={onNext}
            />
            <a className="ab-resume" href={resume} download="Anas-Lakhal-CV.pdf">
              DOWNLOAD RESUME <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <span className="ab-folio">02</span>
    </article>
  )
}
