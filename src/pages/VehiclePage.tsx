import { Link, useParams } from 'react-router'
import { formatMoney, getVehicle } from '../data/vehicles.ts'

export function VehiclePage() {
  const { id } = useParams()
  const vehicle = id ? getVehicle(id) : undefined

  if (!vehicle) {
    return (
      <section>
        <h1>Vehicle not found</h1>
        <p>
          <Link to="/">Back to inventory</Link>
        </p>
      </section>
    )
  }

  const bid =
    vehicle.current_bid != null ? formatMoney(vehicle.current_bid) : 'No bids yet'

  return (
    <article>
      <p>
        <Link to="/">Back to inventory</Link>
      </p>
      <header className="page-header">
        <h1>
          {vehicle.year} {vehicle.make} {vehicle.model}
        </h1>
        <p>
          {vehicle.trim} · Lot {vehicle.lot} · {vehicle.selling_dealership}
        </p>
      </header>
      <p className="bid">{bid}</p>
      <p>
        {vehicle.city}, {vehicle.province} · {vehicle.odometer_km.toLocaleString('en-CA')} km
      </p>
    </article>
  )
}
