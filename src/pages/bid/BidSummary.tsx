import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { VehicleCardFact, VehicleCardMedia, VehicleCardSummary } from '../../components/VehicleCard/index.ts'
import { formatMoney } from '../../util/data/vehicles.ts'
import { formatAuctionDate } from '../../util/formatAuctionDate.ts'
import { moneyOr } from '../../util/moneyOr.ts'
import { formatLocation } from '../../util/vehicleDisplay.ts'
import type { Vehicle } from '../../types/vehicle.ts'

export function BidSummary({ vehicle, live }: { vehicle: Vehicle; live: boolean }) {
  return (
    <Card>
      <VehicleCardMedia vehicle={vehicle} layout="grid" />
      <CardContent sx={{ display: 'grid', gap: 1.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Lot {vehicle.lot}
          </Typography>
          <Typography variant="overline" color={live ? 'secondary.main' : 'text.secondary'}>
            {live ? 'Live' : 'Upcoming'}
          </Typography>
        </Box>
        <VehicleCardSummary vehicle={vehicle} component="h2" linked={false} />
        <Typography variant="body2" color="text.secondary">
          {vehicle.selling_dealership} · {formatLocation(vehicle)}
        </Typography>
        <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: '1fr 1fr' }}>
          <VehicleCardFact label="Starting bid" value={formatMoney(vehicle.starting_bid)} />
          <VehicleCardFact label="Reserve" value={moneyOr(vehicle.reserve_price)} />
          <VehicleCardFact label="Buy now" value={moneyOr(vehicle.buy_now_price)} />
          <VehicleCardFact label="Scheduled start" value={formatAuctionDate(vehicle.auction_start)} />
        </Box>
      </CardContent>
    </Card>
  )
}
