export default function Badge({ value }) {
  return <span className={`badge is-${value.rating}`}>{value.label}</span>
}
