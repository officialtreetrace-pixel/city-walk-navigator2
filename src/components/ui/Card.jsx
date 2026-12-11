export default function Card({ title, as: Tag = 'section', className = '', children }) {
  return (
    <Tag className={`card ${className}`.trim()}>
      {title && <h2 className="card-title">{title}</h2>}
      {children}
    </Tag>
  )
}
