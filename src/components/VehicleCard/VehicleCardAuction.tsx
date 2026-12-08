import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'
import { bidCountLabel } from '../AuctionPanel.tsx'
import type { Vehicle } from '../../types/vehicle.ts'
import { bidCount, highestBid, isAuctionLive, latestUserBid, previousBid } from '../../util/bids.ts'
import { formatMoney } from '../../util/data/vehicles.ts'
import { formatAuctionDate } from '../../util/formatAuctionDate.ts'
import { useSession } from '../../util/session/store.ts'

export function VehicleCardAuction({
  vehicle,
  children,
  showYourBid = false,
}: {
  vehicle: Vehicle
  children: ReactNode
  showYourBid?: boolean
}) {
  const bids = useSession((state) => state.bids)
  const live = isAuctionLive(vehicle.auction_start, Date.now())
  const highest = highestBid(vehicle, bids)
  const yours = latestUserBid(bids, vehicle.id)
  const prior = previousBid(vehicle, bids)
  const count = bidCount(vehicle, bids)

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: 0 }}>{children}</Box>
        <Box sx={{ flexShrink: 0, textAlign: 'right' }}>
          {showYourBid && yours ? (
            <>
              <Typography variant="body2" color="text.secondary">
                Your bid
              </Typography>
              <Typography variant="subtitle1" component="p" sx={{ m: 0 }}>
                {formatMoney(yours.amount)}
              </Typography>
              {prior != null ? (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Previous bid
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {formatMoney(prior)}
                  </Typography>
                </Box>
              ) : null}
            </>
          ) : (
            <>
              <Typography variant="subtitle1" component="p" sx={{ m: 0 }}>
                {formatMoney(highest ?? vehicle.starting_bid)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {highest != null ? 'Current bid' : 'Starting bid'}
              </Typography>
            </>
          )}
          {vehicle.reserve_price != null || vehicle.buy_now_price != null ? (
            <Box sx={{ display: 'grid', gap: 0.25, mt: 1 }}>
              {vehicle.reserve_price != null ? (
                <Typography variant="body2" color="text.secondary">
                  Reserve {formatMoney(vehicle.reserve_price)}
                </Typography>
              ) : null}
              {vehicle.buy_now_price != null ? (
                <Typography variant="body2" color="text.secondary">
                  Buy now {formatMoney(vehicle.buy_now_price)}
                </Typography>
              ) : null}
            </Box>
          ) : null}
        </Box>
      </Box>
      <Box sx={{ mt: 1.5 }}>
        <Divider />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          {bidCountLabel(count)}
          {' · '}
          {live ? 'Live' : formatAuctionDate(vehicle.auction_start)}
        </Typography>
      </Box>
    </>
  )
}
