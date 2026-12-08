import { VehicleListing } from '../components/VehicleListing.tsx'
import { vehicles } from '../util/data/vehicles.ts'
import { useSession } from '../util/session/store.ts'

export function BidsPage() {
  const bids = useSession((state) => state.bids)
  const bidOn = new Set(bids.map((bid) => bid.vehicleId))
  const listed = vehicles.filter((vehicle) => bidOn.has(vehicle.id))
  const description =
    listed.length === 0
      ? 'No current bids yet.'
      : `${listed.length} ${listed.length === 1 ? 'vehicle' : 'vehicles'} you've bid on.`

  return <VehicleListing title="Bids" description={description} vehicles={listed} showYourBid />
}
