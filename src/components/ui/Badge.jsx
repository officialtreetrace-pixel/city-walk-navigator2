export default function Badge({ tone = 'gold', children }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}
