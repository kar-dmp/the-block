import {
  BID_STEP,
  DEMO_COUNTDOWN_MS,
  adjustBid,
  bidCount,
  biddingDeadline,
  canPlaceBid,
  highestBid,
  isAuctionLive,
  isBelowReserve,
  latestActivity,
  latestBidsByVehicle,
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

test('shows the dataset bid until the buyer places one', () => {
  expect(latestActivity(vehicle(), [])).toEqual({
    bidder: 'Bidder not provided',
    status: 'Highest bid',
    amount: 15500,
  })

  expect(latestActivity(vehicle(), [bid(16000), bid(16500)])).toEqual({
    bidder: 'You',
    status: 'Your bid',
    amount: 16500,
  })

  expect(latestActivity(vehicle({ current_bid: null, bid_count: 0 }), [])).toBeNull()
})

test('keeps one row per vehicle with the latest amount in first-bid order', () => {
  expect(
    latestBidsByVehicle([
      bid(16000, 'jeep', 't1'),
      bid(10000, 'mazda', 't2'),
      bid(16500, 'jeep', 't3'),
    ]),
  ).toEqual([bid(16500, 'jeep', 't3'), bid(10000, 'mazda', 't2')])
})

test('steps the amount without going below the minimum', () => {
  expect(adjustBid(16000, 16000, -1)).toBe(16000)
  expect(adjustBid(16000, 16000, 1)).toBe(16500)
})

test('opens a past auction immediately and a future auction after the demo countdown', () => {
  expect(isAuctionLive('2026-12-06T17:00:00', now)).toBe(true)
  expect(biddingDeadline('2026-12-06T17:00:00', now)).toBeNull()

  expect(isAuctionLive('2026-12-11T19:00:00', now)).toBe(false)
  expect(biddingDeadline('2026-12-11T19:00:00', now)).toBe(now + DEMO_COUNTDOWN_MS)
  expect(isAuctionLive('2026-12-11T19:00:00', now, now + DEMO_COUNTDOWN_MS)).toBe(false)
  expect(isAuctionLive('2026-12-11T19:00:00', now + DEMO_COUNTDOWN_MS, now + DEMO_COUNTDOWN_MS)).toBe(
    true,
  )
  expect(biddingDeadline('2026-12-11T19:00:00', now, now + 5_000)).toBe(now + 5_000)
})
