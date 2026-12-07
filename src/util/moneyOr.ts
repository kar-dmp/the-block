import { formatMoney } from '../data/vehicles.ts'

export function moneyOr(amount: number | null) {
  if (amount == null) return 'Not set'
  return formatMoney(amount)
}
