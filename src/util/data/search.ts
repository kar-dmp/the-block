import type { Vehicle } from '../../types/vehicle.ts'
import { vehicles } from './vehicles.ts'

function normalize(value: string) {
  return value.toLowerCase().replace(/-/g, '').replace(/\s+/g, ' ').trim()
}

function searchableText(vehicle: Vehicle) {
  const parts = [
    vehicle.year,
    vehicle.make,
    vehicle.model,
    vehicle.trim,
    vehicle.vin,
    vehicle.body_style,
    vehicle.lot,
    vehicle.exterior_color,
    vehicle.interior_color,
    vehicle.engine,
    vehicle.transmission,
    vehicle.drivetrain,
    vehicle.fuel_type,
    vehicle.odometer_km,
    vehicle.condition_grade,
    vehicle.title_status,
    vehicle.condition_report,
    ...vehicle.damage_notes,
    vehicle.city,
    vehicle.province,
    vehicle.selling_dealership,
    vehicle.starting_bid,
    vehicle.reserve_price,
    vehicle.buy_now_price,
    vehicle.current_bid,
  ]

  return normalize(parts.filter((part) => part != null).join(' '))
}

const index = vehicles.map((vehicle) => ({
  vehicle,
  text: searchableText(vehicle),
}))

export function searchVehicles(query: string) {
  const terms = normalize(query).split(' ').filter(Boolean)
  if (terms.length === 0) return vehicles

  return index
    .filter((entry) => terms.every((term) => entry.text.includes(term)))
    .map((entry) => entry.vehicle)
}
