import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import type { Vehicle } from '../../types/vehicle.ts'

type VehicleCardSummaryProps = {
  vehicle: Vehicle
}

export function VehicleCardSummary({ vehicle }: VehicleCardSummaryProps) {
  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`

  return (
    <Box sx={{ gridArea: 'summary', minWidth: 0 }}>
      <Typography variant="subtitle1" component="h2">
        <Link
          component={RouterLink}
          to={`/vehicles/${vehicle.id}`}
          underline="none"
          color="inherit"
        >
          {title}
        </Link>
      </Typography>
      <Typography variant="body2" color="text.secondary">
        VIN {vehicle.vin} · {vehicle.body_style} · Lot {vehicle.lot}
      </Typography>
    </Box>
  )
}
