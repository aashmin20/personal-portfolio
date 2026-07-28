import './SectionHeading.css'

export default function SectionHeading({ command, title }) {
  return (
    <div className="section-heading">
      <p className="section-heading__command mono">$ {command}</p>
      <h2 className="section-heading__title">{title}</h2>
    </div>
  )
}
