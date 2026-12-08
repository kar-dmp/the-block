import rawVehicles from '../../../data/vehicles.json'
import type { Vehicle } from '../../types/vehicle.ts'

export const vehicles = rawVehicles as Vehicle[]

export function getVehicle(id: string) {
  return vehicles.find((vehicle) => vehicle.id === id)
}

const currency = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  maximumFractionDigits: 0,
})

export function formatMoney(amount: number) {
  return currency.format(amount)
}
