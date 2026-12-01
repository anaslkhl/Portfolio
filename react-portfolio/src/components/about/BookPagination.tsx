interface BookPaginationProps {
  labels: string[]
  active: number
  onSelect: (index: number) => void
  onPrevious: () => void
  onNext: () => void
}

export default function BookPagination({ labels, active, onSelect, onPrevious, onNext }: BookPaginationProps) {
  return (
    <div className="ab-pagination">
      <div className="ab-dots" role="group" aria-label="Dossier pages">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`ab-dot ${index === active ? 'is-active' : ''}`}
            aria-label={`Page ${index + 1}: ${label}`}
            aria-pressed={index === active}
            onClick={() => onSelect(index)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="ab-arrows" role="group" aria-label="Page controls">
        <button type="button" aria-label="Previous page" onClick={onPrevious}>&lt;</button>
        <span aria-hidden="true" className="ab-arrow-divider" />
        <button type="button" aria-label="Next page" onClick={onNext}>&gt;</button>
      </div>
    </div>
  )
}
