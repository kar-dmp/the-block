import { useEffect, useState } from 'react'
import type { Vehicle } from '../types/vehicle.ts'
import { DEMO_COUNTDOWN_MS, biddingDeadline, isAuctionLive, secondsUntilOpen } from './bids.ts'
import { rememberBiddingOpensAt, useSession } from './session/store.ts'

export function useAuction(vehicle: Vehicle) {
  const session = useSession()
  const stored = session.biddingOpensAt[vehicle.id]
  const [now, setNow] = useState(() => Date.now())
  const live = isAuctionLive(vehicle.auction_start, now, stored)

  useEffect(() => {
    if (stored != null) return
    const deadline = biddingDeadline(vehicle.auction_start, Date.now())
    if (deadline == null) return
    rememberBiddingOpensAt(vehicle.id, deadline)
  }, [stored, vehicle.auction_start, vehicle.id])

  useEffect(() => {
    if (live) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [live])

  const secondsLeft = live
    ? 0
    : stored == null
      ? DEMO_COUNTDOWN_MS / 1000
      : secondsUntilOpen(stored, now)

  return { live, secondsLeft, bids: session.bids }
}
