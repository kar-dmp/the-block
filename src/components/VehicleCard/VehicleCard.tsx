import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import type { Vehicle } from '../../types/vehicle.ts'
import { VehicleCardMedia } from './VehicleCardMedia.tsx'
import { VehicleCardSummary } from './VehicleCardSummary.tsx'
import { formatLocation, formatOdometer } from '../../util/vehicleDisplay.ts'

export type VehicleCardLayout = 'grid' | 'list'

type VehicleCardProps = {
  vehicle: Vehicle
  layout: VehicleCardLayout
}

function VehicleCardMeta({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Box>
      <Typography variant="body2" color="text.secondary">
        {vehicle.engine}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {formatOdometer(vehicle)}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {formatLocation(vehicle)}
      </Typography>
    </Box>
  )
}

export function VehicleCard({ vehicle, layout }: VehicleCardProps) {
  return (
    <Card
      component="li"
      sx={{
        overflow: 'hidden',
        height: layout === 'grid' ? '100%' : undefined,
        display: 'flex',
        flexDirection: layout === 'grid' ? 'column' : { xs: 'column', sm: 'row' },
      }}
    >
      <VehicleCardMedia vehicle={vehicle} layout={layout} />
      <CardContent sx={{ flex: 1, minWidth: 0 }}>
        <VehicleCardSummary vehicle={vehicle} />
        <VehicleCardMeta vehicle={vehicle} />
      </CardContent>
    </Card>
  )
}
