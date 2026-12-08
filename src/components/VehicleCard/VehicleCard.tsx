import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import type { Vehicle } from '../../types/vehicle.ts'
import { formatLocation, formatOdometer } from '../../util/vehicleDisplay.ts'
import { VehicleCardMedia } from './VehicleCardMedia.tsx'
import { VehicleCardSummary } from './VehicleCardSummary.tsx'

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
    <Box component="li" sx={{ display: 'flex', minWidth: 0 }}>
      <Card
        component={RouterLink}
        to={`/vehicles/${vehicle.id}`}
        sx={{
          flex: 1,
          minWidth: 0,
          overflow: 'hidden',
          width: '100%',
          height: layout === 'grid' ? '100%' : undefined,
          display: 'flex',
          flexDirection: layout === 'grid' ? 'column' : { xs: 'column', sm: 'row' },
          textDecoration: 'none',
          color: 'inherit',
          transition: (theme) =>
            theme.transitions.create(['border-color', 'box-shadow'], {
              duration: theme.transitions.duration.shorter,
              easing: theme.transitions.easing.easeInOut,
            }),
          '&:hover, &:focus-visible': {
            borderColor: 'secondary.light',
            boxShadow: (theme) => `0 0 0 1px ${theme.palette.secondary.light}`,
          },
        }}
      >
        <VehicleCardMedia vehicle={vehicle} layout={layout} />
        <CardContent sx={{ flex: 1, minWidth: 0 }}>
          <VehicleCardSummary vehicle={vehicle} linked={false} />
          <VehicleCardMeta vehicle={vehicle} />
        </CardContent>
      </Card>
    </Box>
  )
}
