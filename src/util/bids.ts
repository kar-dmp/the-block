import type { Vehicle } from '../types/vehicle.ts'
import type { PlacedBid } from './session/store.ts'

export const BID_STEP = 500

export type PricedVehicle = Pick<
  Vehicle,
  'id' | 'current_bid' | 'starting_bid' | 'bid_count' | 'reserve_price'
>

export type CurrentBid = {
  vehicleId: string
  amount: number
  yours: boolean
}

export function userBids(bids: PlacedBid[], vehicleId: string) {
  return bids.filter((bid) => bid.vehicleId === vehicleId)
}

export function latestUserBid(bids: PlacedBid[], vehicleId: string) {
  for (let index = bids.length - 1; index >= 0; index -= 1) {
    const bid = bids[index]
    if (bid?.vehicleId === vehicleId) return bid
  }
  return null
}

export function previousBid(vehicle: PricedVehicle, bids: PlacedBid[]) {
  const latest = latestUserBid(bids, vehicle.id)
  const amounts = userBids(bids, vehicle.id)
    .filter((bid) => bid !== latest)
    .map((bid) => bid.amount)
  if (vehicle.current_bid != null) amounts.push(vehicle.current_bid)
  if (amounts.length === 0) return null
  return Math.max(...amounts)
}

export function currentBids(listings: PricedVehicle[], bids: PlacedBid[]): CurrentBid[] {
  return listings.flatMap((listing) => {
    const amount = highestBid(listing, bids)
    if (amount == null) return []
    return [
      {
        vehicleId: listing.id,
        amount,
        yours: latestUserBid(bids, listing.id)?.amount === amount,
      },
    ]
  })
}

export function highestBid(vehicle: PricedVehicle, bids: PlacedBid[]) {
  const amounts = userBids(bids, vehicle.id).map((bid) => bid.amount)
  if (vehicle.current_bid != null) amounts.push(vehicle.current_bid)
  if (amounts.length === 0) return null
  return Math.max(...amounts)
}

export function minimumBid(vehicle: PricedVehicle, bids: PlacedBid[]) {
  const highest = highestBid(vehicle, bids)
  if (highest == null) return vehicle.starting_bid
  return highest + BID_STEP
}

export function bidCount(vehicle: PricedVehicle, bids: PlacedBid[]) {
  return vehicle.bid_count + userBids(bids, vehicle.id).length
}

export function canPlaceBid(
  vehicle: PricedVehicle,
  bids: PlacedBid[],
  amount: number,
  live: boolean,
) {
  if (!live) return false
  if (!Number.isInteger(amount) || amount <= 0) return false
  const minimum = minimumBid(vehicle, bids)
  if (amount < minimum) return false
  return (amount - minimum) % BID_STEP === 0
}

export function adjustBid(amount: number, minimum: number, direction: 1 | -1) {
  return Math.max(minimum, amount + direction * BID_STEP)
}

export function readBidAmount(value: string | null) {
  if (value == null || !/^\d+$/.test(value)) return null
  return Number(value)
}

export function isBelowReserve(vehicle: PricedVehicle, amount: number) {
  return vehicle.reserve_price != null && amount < vehicle.reserve_price
}

export function isAuctionLive(auctionStart: string, now: number) {
  const start = new Date(auctionStart).getTime()
  if (Number.isNaN(start)) return false
  return start <= now
}

export function timeUntilStart(auctionStart: string, now: number) {
  const start = new Date(auctionStart).getTime()
  if (Number.isNaN(start)) return 0
  return Math.max(0, start - now)
}

export function formatCountdown(ms: number) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const days = Math.floor(totalSeconds / 86_400)
  const hours = Math.floor((totalSeconds % 86_400) / 3_600)
  const minutes = Math.floor((totalSeconds % 3_600) / 60)
  const seconds = totalSeconds % 60
  const unit = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

  if (days > 0) return hours > 0 ? `${unit(days, 'day')} ${unit(hours, 'hour')}` : unit(days, 'day')
  if (hours > 0) return minutes > 0 ? `${unit(hours, 'hour')} ${unit(minutes, 'minute')}` : unit(hours, 'hour')
  if (minutes > 0) {
    return seconds > 0 ? `${unit(minutes, 'minute')} ${unit(seconds, 'second')}` : unit(minutes, 'minute')
  }
  return unit(seconds, 'second')
}
