import { readState } from '../data/features.js'
import Badge from './Badge.jsx'

export default function Value({ app, feature }) {
  if (feature.type === 'text') return <p className="value">{app[feature.id]}</p>
  const value = readState(app, feature)
  return (
    <div className="value">
      <Badge value={value} />
      {value.note && <p>{value.note}</p>}
    </div>
  )
}
