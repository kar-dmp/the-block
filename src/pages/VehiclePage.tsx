import { Link, useParams } from 'react-router'
import { VehicleDetail } from '../components/VehicleDetail/VehicleDetail.tsx'
import { getVehicle } from '../util/data/vehicles.ts'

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

  return (
    <>
      <p>
        <Link to="/">Back to inventory</Link>
      </p>
      <VehicleDetail key={vehicle.id} vehicle={vehicle} />
    </>
  )
}
