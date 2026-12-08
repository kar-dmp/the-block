import {
  BID_STEP,
  adjustBid,
  bidCount,
  canPlaceBid,
  highestBid,
  currentBids,
  formatCountdown,
  previousBid,
  isAuctionLive,
  isBelowReserve,
  minimumBid,
} from './bids.ts'
import type { PlacedBid } from './session/store.ts'
import type { PricedVehicle } from './bids.ts'

const now = new Date('2026-12-08T15:00:00').getTime()

function vehicle(overrides: Partial<PricedVehicle> = {}): PricedVehicle {
  return {
    id: 'jeep',
    current_bid: 15500,
    starting_bid: 15000,
    reserve_price: 18000,
    bid_count: 9,
    ...overrides,
  }
}

function bid(amount: number, vehicleId = 'jeep', placedAt = '2026-12-08T15:01:00.000Z'): PlacedBid {
  return { vehicleId, amount, placedAt }
}

test('minimum bid is one step above the current highest', () => {
  expect(minimumBid(vehicle(), [])).toBe(15500 + BID_STEP)
  expect(highestBid(vehicle(), [])).toBe(15500)
})

test('minimum bid is the starting bid when nobody has bid', () => {
  const listing = vehicle({ current_bid: null, bid_count: 0 })
  expect(highestBid(listing, [])).toBeNull()
  expect(minimumBid(listing, [])).toBe(15000)
})

test('accepts a bid below the reserve when it meets the minimum and the auction is live', () => {
  const listing = vehicle()
  const amount = minimumBid(listing, [])

  expect(isBelowReserve(listing, amount)).toBe(true)
  expect(canPlaceBid(listing, [], amount, true)).toBe(true)
  expect(canPlaceBid(listing, [], amount - BID_STEP, true)).toBe(false)
  expect(canPlaceBid(listing, [], amount, false)).toBe(false)
  expect(canPlaceBid(listing, [], amount + 250, true)).toBe(false)
})

test('raises the minimum after the buyer bids and counts those bids', () => {
  const bids = [bid(16000), bid(16500)]

  expect(highestBid(vehicle(), bids)).toBe(16500)
  expect(minimumBid(vehicle(), bids)).toBe(17000)
  expect(bidCount(vehicle(), bids)).toBe(11)
})

test('lists the current bid for every vehicle that has one', () => {
  const listings = [
    vehicle(),
    vehicle({ id: 'mazda', current_bid: null, bid_count: 0 }),
    vehicle({ id: 'empty', current_bid: null, bid_count: 0 }),
  ]

  expect(currentBids(listings, [bid(16000, 'mazda')])).toEqual([
    { vehicleId: 'jeep', amount: 15500, yours: false },
    { vehicleId: 'mazda', amount: 16000, yours: true },
  ])
  expect(currentBids([vehicle()], [bid(16000), bid(16500)])).toEqual([
    { vehicleId: 'jeep', amount: 16500, yours: true },
  ])
})

test('previous bid is the high bid before the latest one you placed', () => {
  expect(previousBid(vehicle(), [bid(16000)])).toBe(15500)
  expect(previousBid(vehicle(), [bid(16000), bid(16500)])).toBe(16000)
  expect(previousBid(vehicle({ current_bid: null }), [bid(16000)])).toBeNull()
})

test('steps the amount without going below the minimum', () => {
  expect(adjustBid(16000, 16000, -1)).toBe(16000)
  expect(adjustBid(16000, 16000, 1)).toBe(16500)
})

test('is live only after the auction start in the data', () => {
  expect(isAuctionLive('2026-12-06T17:00:00', now)).toBe(true)
  expect(isAuctionLive('2026-12-11T19:00:00', now)).toBe(false)
  expect(isAuctionLive('not-a-date', now)).toBe(false)
})

test('counts down to the scheduled start', () => {
  expect(formatCountdown(3 * 86_400_000 + 4 * 3_600_000)).toBe('3 days 4 hours')
  expect(formatCountdown(90_000)).toBe('1 minute 30 seconds')
  expect(formatCountdown(1_000)).toBe('1 second')
})
