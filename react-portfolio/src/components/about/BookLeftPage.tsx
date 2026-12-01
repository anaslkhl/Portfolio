import portrait from '../../assets/images/portrait.png'

export default function BookLeftPage() {
  return (
    <span className="ab-cover-face ab-cover-inside" aria-hidden="true">
      <span className="ab-left-spine-shadow" />
      <span className="ab-left-page-border" aria-hidden="true" />
      <span className="ab-left-corner ab-left-corner--tl" aria-hidden="true" />
      <span className="ab-left-corner ab-left-corner--tr" aria-hidden="true" />
      <span className="ab-left-corner ab-left-corner--bl" aria-hidden="true" />
      <span className="ab-left-corner ab-left-corner--br" aria-hidden="true" />

      <span className="ab-identity-plate">
        <span className="ab-identity-plate__frame">
          <span className="ab-identity-plate__image">
            <img src={portrait} alt="" draggable={false} />
            <span className="ab-identity-plate__light" aria-hidden="true" />
          </span>
        </span>

        <span className="ab-identity-caption">
          <span className="ab-caption-rule" aria-hidden="true" />
          <span className="ab-caption-name">ANAS LAKHAL</span>
          <span className="ab-caption-role">FULL STACK DEVELOPER</span>
          <span className="ab-caption-school">YOUCODE · UM6P</span>
          <span className="ab-caption-rule" aria-hidden="true" />
        </span>
      </span>

      <span className="ab-folio ab-folio--left">01</span>
    </span>
  )
}
