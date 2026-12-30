import { provinces, type Province } from '../data/provinces'

interface ProvinceListProps {
  items?: Province[]
}

export function ProvinceList({ items = provinces }: ProvinceListProps) {
  return (
    <section aria-labelledby="province-list-heading">
      <h2 id="province-list-heading">省级行政区</h2>
      <ul className="province-grid">
        {items.map((province) => (
          <li key={province.code} className="province-card">
            <span className="province-code">{province.code}</span>
            <strong>{province.name}</strong>
            <span className="province-meta">
              {province.region} · 省会 {province.capital}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
