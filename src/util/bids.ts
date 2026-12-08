import type { Vehicle } from '../types/vehicle.ts'
import type { PlacedBid } from './session/store.ts'

export const BID_STEP = 500
export const DEMO_COUNTDOWN_MS = 15_000

export type PricedVehicle = Pick<
  Vehicle,
  'id' | 'current_bid' | 'starting_bid' | 'bid_count' | 'reserve_price'
>

export type BidActivity = {
  bidder: 'You' | 'Bidder not provided'
  status: 'Your bid' | 'Highest bid'
  amount: number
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

export function latestBidsByVehicle(bids: PlacedBid[]) {
  const order: string[] = []
  const latest = new Map<string, PlacedBid>()

  for (const bid of bids) {
    if (!latest.has(bid.vehicleId)) order.push(bid.vehicleId)
    latest.set(bid.vehicleId, bid)
  }

  return order.flatMap((vehicleId) => {
    const bid = latest.get(vehicleId)
    return bid ? [bid] : []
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

export function latestActivity(vehicle: PricedVehicle, bids: PlacedBid[]): BidActivity | null {
  const latest = latestUserBid(bids, vehicle.id)
  if (latest) {
    return { bidder: 'You', status: 'Your bid', amount: latest.amount }
  }
  if (vehicle.current_bid != null) {
    return {
      bidder: 'Bidder not provided',
      status: 'Highest bid',
      amount: vehicle.current_bid,
    }
  }
  return null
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

export function isAuctionLive(auctionStart: string, now: number, stored?: number) {
  const start = new Date(auctionStart).getTime()
  if (Number.isNaN(start)) return false
  if (start <= now) return true
  return stored != null && now >= stored
}

export function biddingDeadline(auctionStart: string, now: number, stored?: number) {
  const start = new Date(auctionStart).getTime()
  if (Number.isNaN(start) || start <= now) return null
  return stored ?? now + DEMO_COUNTDOWN_MS
}

export function secondsUntilOpen(opensAt: number, now: number) {
  return Math.max(0, Math.ceil((opensAt - now) / 1000))
}
