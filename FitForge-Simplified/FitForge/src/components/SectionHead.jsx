import './SectionHead.css'

export default function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-sub">{text}</p>}
    </div>
  )
}
