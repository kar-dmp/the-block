import { Link } from 'react-router'
import { formatMoney, vehicles } from '../data/vehicles.ts'

export function InventoryPage() {
  return (
    <section>
      <header className="page-header">
        <h1>Inventory</h1>
        <p>{vehicles.length} vehicles listed by selling dealerships.</p>
      </header>
      <ul className="vehicle-list">
        {vehicles.map((vehicle) => (
          <li key={vehicle.id}>
            <Link to={`/vehicles/${vehicle.id}`}>
              <span>
                {vehicle.year} {vehicle.make} {vehicle.model}
              </span>{' '}
              <span className="meta">
                {vehicle.trim} · {vehicle.city}
                {vehicle.current_bid != null ? ` · ${formatMoney(vehicle.current_bid)}` : ''}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
