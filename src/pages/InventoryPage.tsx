import Stack from '@mui/material/Stack'
import { VehicleCard } from '../components/VehicleCard/index.ts'
import { vehicles } from '../data/vehicles.ts'

export function InventoryPage() {
  return (
    <section>
      <header className="page-header">
        <h1>Inventory</h1>
        <p>{vehicles.length} vehicles listed by selling dealerships.</p>
      </header>
      <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, mt: 2, p: 0 }}>
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </Stack>
    </section>
  )
}
