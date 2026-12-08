import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import { bidCount, formatCountdown, highestBid } from '../util/bids.ts'
import { formatMoney } from '../util/data/vehicles.ts'
import { formatAuctionDate } from '../util/formatAuctionDate.ts'
import { useAuction } from '../util/useAuction.ts'
import type { Vehicle } from '../types/vehicle.ts'

export function bidCountLabel(count: number) {
  return count === 1 ? '1 bid' : `${count} bids`
}

export function AuctionClosed({ remainingMs }: { remainingMs: number }) {
  return (
    <Box sx={{ display: 'grid', gap: 1.5 }}>
      <Box>
        <Typography color="text.secondary">Bidding opens in</Typography>
        <Typography variant="h3" component="p" sx={{ m: 0 }} aria-live="polite">
          {formatCountdown(remainingMs)}
        </Typography>
      </Box>
      <Button variant="contained" disabled>
        Bidding not open
      </Button>
      <Typography variant="body2" color="text.secondary">
        Bidding opens at the scheduled start.
      </Typography>
    </Box>
  )
}

function PriceRow({ label, value }: { label: string; value: string }) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 2,
        py: 1.25,
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 700 }}>
        {value}
      </Typography>
    </Box>
  )
}

export function AuctionPanel({ vehicle }: { vehicle: Vehicle }) {
  const { live, bids, remainingMs } = useAuction(vehicle)
  const highest = highestBid(vehicle, bids)
  const count = bidCount(vehicle, bids)

  return (
    <Card sx={{ overflow: 'hidden' }}>
      <Box
        sx={{
          display: 'grid',
          gap: 1,
          p: 2,
          bgcolor: 'primary.dark',
          color: 'primary.contrastText',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
          <Typography variant="overline" sx={{ letterSpacing: '0.08em' }}>
            Auction summary
          </Typography>
          <Typography
            variant="body2"
            className={live ? 'live-badge' : undefined}
            sx={{
              px: 1,
              py: 0.25,
              borderRadius: 999,
              bgcolor: live ? 'secondary.light' : 'grey.300',
              color: 'primary.dark',
              fontWeight: 700,
            }}
          >
            {live ? 'Live' : 'Upcoming'}
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Current bid
          </Typography>
          <Typography variant="h2" component="p" sx={{ m: 0, fontSize: '2rem' }}>
            {highest != null ? formatMoney(highest) : 'No bids yet'}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {bidCountLabel(count)}
          </Typography>
        </Box>
      </Box>
      <CardContent sx={{ display: 'grid', gap: 1.5 }}>
        {live ? (
          <>
            <Button component={RouterLink} to={`/vehicles/${vehicle.id}/bid`} variant="contained">
              Place a bid
            </Button>
            <Typography variant="body2" color="text.secondary">
              Demo auction · No real bids are submitted.
            </Typography>
          </>
        ) : (
          <AuctionClosed remainingMs={remainingMs} />
        )}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
            Scheduled start
          </Typography>
          <Typography sx={{ fontWeight: 700, mt: 0.25 }}>{formatAuctionDate(vehicle.auction_start)}</Typography>
        </Box>
        <Box>
          <PriceRow label="Starting bid" value={formatMoney(vehicle.starting_bid)} />
          <PriceRow
            label="Reserve price"
            value={vehicle.reserve_price != null ? formatMoney(vehicle.reserve_price) : 'Not available'}
          />
          <PriceRow
            label="Buy now"
            value={vehicle.buy_now_price != null ? formatMoney(vehicle.buy_now_price) : 'Not available'}
          />
        </Box>
      </CardContent>
    </Card>
  )
}
