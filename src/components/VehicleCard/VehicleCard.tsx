import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import type { Vehicle } from '../../types/vehicle.ts'
import { VehicleCardAuction } from './VehicleCardAuction.tsx'
import { VehicleCardDetails } from './VehicleCardDetails.tsx'
import { VehicleCardMedia } from './VehicleCardMedia.tsx'
import { VehicleCardSummary } from './VehicleCardSummary.tsx'

type VehicleCardProps = {
  vehicle: Vehicle
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Card component="li">
      <CardContent>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            alignItems: 'start',
            gridTemplateColumns: { xs: '1fr', sm: '280px minmax(0, 1fr) auto' },
            gridTemplateAreas: {
              xs: '"media" "summary" "details" "bid" "auction"',
              sm: '"media summary bid" "media details details" "media auction auction"',
            },
          }}
        >
          <VehicleCardMedia vehicle={vehicle} />
          <VehicleCardSummary vehicle={vehicle} />
          <VehicleCardDetails vehicle={vehicle} />
          <VehicleCardAuction vehicle={vehicle} />
        </Box>
      </CardContent>
    </Card>
  )
}
