import type { Vehicle } from '../types/vehicle.ts'

// Shared edges belong to the lower range, so 50,000 km stays in 25,000–50,000.
export const mileageBuckets = [
  { id: 'under-25', label: 'Under 25,000 km', matches: (km: number) => km < 25_000 },
  { id: '25-50', label: '25,000–50,000 km', matches: (km: number) => km >= 25_000 && km <= 50_000 },
  { id: '50-100', label: '50,000–100,000 km', matches: (km: number) => km > 50_000 && km <= 100_000 },
  { id: '100-150', label: '100,000–150,000 km', matches: (km: number) => km > 100_000 && km <= 150_000 },
  { id: 'over-150', label: 'Over 150,000 km', matches: (km: number) => km > 150_000 },
] as const

export type MileageBucket = (typeof mileageBuckets)[number]['id']

export type InventoryFilterState = {
  query: string
  make: string | null
  bodyStyle: string | null
  year: number | null
  mileage: MileageBucket | null
  fuel: string | null
  drivetrain: string | null
  transmission: string | null
  province: string | null
}

export type InventoryFilterOptions = {
  makes: string[]
  bodyStyles: string[]
  years: number[]
  fuels: string[]
  drivetrains: string[]
  transmissions: string[]
  provinces: string[]
}

export const emptyFilters: InventoryFilterState = {
  query: '',
  make: null,
  bodyStyle: null,
  year: null,
  mileage: null,
  fuel: null,
  drivetrain: null,
  transmission: null,
  province: null,
}

const drawerFilterKeys = ['fuel', 'drivetrain', 'transmission', 'province'] as const

export function formatFilterLabel(value: string) {
  if (value === value.toUpperCase()) return value
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function isMileageBucket(value: string): value is MileageBucket {
  return mileageBuckets.some((bucket) => bucket.id === value)
}

export function drawerFilterCount(filters: InventoryFilterState) {
  return drawerFilterKeys.filter((key) => filters[key] !== null).length
}

export function hasActiveFilters(filters: InventoryFilterState) {
  return (
    filters.query.trim() !== '' ||
    filters.make !== null ||
    filters.bodyStyle !== null ||
    filters.year !== null ||
    filters.mileage !== null ||
    drawerFilterCount(filters) > 0
  )
}

export function inventoryFilterOptions(vehicles: Vehicle[]): InventoryFilterOptions {
  return {
    makes: uniqueLabels(vehicles.map((vehicle) => vehicle.make)),
    bodyStyles: uniqueLabels(vehicles.map((vehicle) => vehicle.body_style)),
    years: [...new Set(vehicles.map((vehicle) => vehicle.year))].sort((a, b) => b - a),
    fuels: uniqueLabels(vehicles.map((vehicle) => vehicle.fuel_type)),
    drivetrains: uniqueLabels(vehicles.map((vehicle) => vehicle.drivetrain)),
    transmissions: uniqueLabels(vehicles.map((vehicle) => vehicle.transmission)),
    provinces: uniqueLabels(vehicles.map((vehicle) => vehicle.province)),
  }
}

export function filterVehicles(vehicles: Vehicle[], filters: InventoryFilterState) {
  const query = filters.query.trim().toLowerCase().replace(/\s+/g, ' ')
  const mileage = mileageBuckets.find((bucket) => bucket.id === filters.mileage)

  return vehicles.filter((vehicle) => {
    if (query && !matchesQuery(vehicle, query)) return false
    if (filters.make && vehicle.make !== filters.make) return false
    if (filters.bodyStyle && vehicle.body_style !== filters.bodyStyle) return false
    if (filters.year !== null && vehicle.year !== filters.year) return false
    if (mileage && !mileage.matches(vehicle.odometer_km)) return false
    if (filters.fuel && vehicle.fuel_type !== filters.fuel) return false
    if (filters.drivetrain && vehicle.drivetrain !== filters.drivetrain) return false
    if (filters.transmission && vehicle.transmission !== filters.transmission) return false
    if (filters.province && vehicle.province !== filters.province) return false
    return true
  })
}

function matchesQuery(vehicle: Vehicle, query: string) {
  const fields = [
    vehicle.make,
    vehicle.model,
    vehicle.vin,
    `${vehicle.make} ${vehicle.model}`,
  ]
  return fields.some((field) => field.toLowerCase().includes(query))
}

function uniqueLabels(values: string[]) {
  return [...new Set(values)].sort((a, b) =>
    formatFilterLabel(a).localeCompare(formatFilterLabel(b), 'en'),
  )
}
