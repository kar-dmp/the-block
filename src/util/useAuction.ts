import { useEffect, useState } from 'react'
import type { Vehicle } from '../types/vehicle.ts'
import { isAuctionLive, timeUntilStart } from './bids.ts'
import { useSession } from './session/store.ts'

export function useAuction(vehicle: Vehicle) {
  const bids = useSession((state) => state.bids)
  const [now, setNow] = useState(() => Date.now())
  const live = isAuctionLive(vehicle.auction_start, now)

  useEffect(() => {
    if (live) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [live])

  return { live, bids, remainingMs: timeUntilStart(vehicle.auction_start, now) }
}
