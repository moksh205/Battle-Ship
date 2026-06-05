function SectionTitle({ eyebrow, title, align = 'left' }) {
  return (
    <div className={`section-title ${align === 'center' ? 'center' : ''}`}>
      <p className="pixel-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

export default SectionTitle
