import { useState } from 'react'
import { InventorySearch } from '../components/InventorySearch.tsx'
import { VehicleListing } from '../components/VehicleListing.tsx'
import { vehicles } from '../util/data/vehicles.ts'
import {
  emptyFilters,
  filterVehicles,
  inventoryFilterOptions,
  type InventoryFilterState,
} from '../util/inventorySearch.ts'

const options = inventoryFilterOptions(vehicles)

export function InventoryPage() {
  const [filters, setFilters] = useState<InventoryFilterState>(emptyFilters)
  const listed = filterVehicles(vehicles, filters)
  const noun = listed.length === 1 ? 'vehicle' : 'vehicles'

  return (
    <VehicleListing
      title="Inventory"
      description={`${listed.length} ${noun} listed by selling dealerships.`}
      vehicles={listed}
      emptyMessage="No vehicles match your search."
      toolbar={
        <InventorySearch
          filters={filters}
          options={options}
          resultCount={listed.length}
          onChange={setFilters}
        />
      }
    />
  )
}
