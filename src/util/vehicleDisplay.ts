import type { Vehicle } from '../types/vehicle.ts'

export function formatOdometer(vehicle: Vehicle) {
  return `${vehicle.odometer_km.toLocaleString('en-CA')} km`
}

export function formatLocation(vehicle: Vehicle) {
  return `${vehicle.city}, ${vehicle.province}`
}
