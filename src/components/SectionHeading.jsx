export default function SectionHeading({ eyebrow, title, number }) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span>{number}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
    </div>
  )
}
