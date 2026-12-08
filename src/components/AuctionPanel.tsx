import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import { bidCount, highestBid } from '../util/bids.ts'
import { formatMoney } from '../util/data/vehicles.ts'
import { useAuction } from '../util/useAuction.ts'
import type { Vehicle } from '../types/vehicle.ts'

export function countdownLabel(seconds: number) {
  const rounded = Math.max(0, Math.ceil(seconds))
  return rounded === 1 ? '1 second' : `${rounded} seconds`
}

export function bidCountLabel(count: number) {
  return count === 1 ? '1 bid' : `${count} bids`
}

export function AuctionClosed({ secondsLeft }: { secondsLeft: number }) {
  return (
    <Box sx={{ display: 'grid', gap: 1.5 }}>
      <Box>
        <Typography color="text.secondary">Bidding opens in</Typography>
        <Typography variant="h3" component="p" sx={{ m: 0 }} aria-live="polite">
          {countdownLabel(secondsLeft)}
        </Typography>
      </Box>
      <Button variant="contained" disabled>
        Bidding not open
      </Button>
      <Typography variant="body2" color="text.secondary">
        Accelerated demo countdown. Bidding opens automatically in this preview.
      </Typography>
    </Box>
  )
}

export function AuctionPanel({ vehicle }: { vehicle: Vehicle }) {
  const { live, secondsLeft, bids } = useAuction(vehicle)
  const highest = highestBid(vehicle, bids)
  const count = bidCount(vehicle, bids)

  return (
    <Card sx={{ flex: { sm: '0 0 300px' }, width: { xs: '100%', sm: 300 } }}>
      <CardContent sx={{ display: 'grid', gap: 1.5 }}>
        <Typography variant="overline" color={live ? 'secondary.main' : 'text.secondary'}>
          {live ? 'Live' : 'Upcoming'}
        </Typography>
        {live ? (
          <>
            <Box>
              <Typography color="text.secondary">Current bid</Typography>
              <Typography variant="h3" component="p" sx={{ m: 0 }}>
                {highest != null ? formatMoney(highest) : 'No bids yet'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {bidCountLabel(count)}
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to={`/vehicles/${vehicle.id}/bid`}
              variant="contained"
            >
              Place a bid
            </Button>
            <Button
              component={RouterLink}
              to={`/vehicles/${vehicle.id}/bids`}
              variant="outlined"
            >
              View current bids
            </Button>
            <Typography variant="body2" color="text.secondary">
              Demo auction · No real bids are submitted.
            </Typography>
          </>
        ) : (
          <AuctionClosed secondsLeft={secondsLeft} />
        )}
      </CardContent>
    </Card>
  )
}
