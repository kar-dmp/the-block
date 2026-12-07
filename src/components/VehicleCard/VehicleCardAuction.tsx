import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { formatMoney } from '../../data/vehicles.ts'
import type { Vehicle } from '../../types/vehicle.ts'
import { VehicleCardFact } from './VehicleCardFact.tsx'

type VehicleCardAuctionProps = {
  vehicle: Vehicle
}

const auctionDate = new Intl.DateTimeFormat('en-CA', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function moneyOr(amount: number | null) {
  if (amount == null) return 'Not set'
  return formatMoney(amount)
}

export function VehicleCardAuction({ vehicle }: VehicleCardAuctionProps) {
  const currentBid =
    vehicle.current_bid != null ? formatMoney(vehicle.current_bid) : 'No bids yet'

  return (
    <>
      <Typography
        variant="h3"
        component="p"
        sx={{ gridArea: 'bid', justifySelf: { xs: 'start', sm: 'end' }, m: 0 }}
      >
        {currentBid}
      </Typography>
      <Box
        sx={{
          gridArea: 'auction',
          display: 'grid',
          gap: 1.5,
          minWidth: 0,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
        }}
      >
        <VehicleCardFact
          label="Location"
          value={`${vehicle.city}, ${vehicle.province}`}
        />
        <VehicleCardFact label="Dealership" value={vehicle.selling_dealership} />
        <VehicleCardFact
          label="Auction"
          value={auctionDate.format(new Date(vehicle.auction_start))}
        />
        <VehicleCardFact label="Starting bid" value={formatMoney(vehicle.starting_bid)} />
        <VehicleCardFact label="Reserve" value={moneyOr(vehicle.reserve_price)} />
        <VehicleCardFact label="Buy now" value={moneyOr(vehicle.buy_now_price)} />
        <VehicleCardFact label="Bids" value={String(vehicle.bid_count)} />
      </Box>
    </>
  )
}
