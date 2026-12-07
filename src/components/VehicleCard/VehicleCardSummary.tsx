import Link from '@mui/material/Link'
import Typography, { type TypographyProps } from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import type { Vehicle } from '../../types/vehicle.ts'

type VehicleCardSummaryProps = {
  vehicle: Vehicle
  component?: 'h1' | 'h2'
  variant?: TypographyProps['variant']
  linked?: boolean
  includeTrim?: boolean
}

export function VehicleCardSummary({
  vehicle,
  component = 'h2',
  variant = 'subtitle1',
  linked = true,
  includeTrim = true,
}: VehicleCardSummaryProps) {
  const name = `${vehicle.year} ${vehicle.make} ${vehicle.model}`
  const title = includeTrim ? `${name} ${vehicle.trim}` : name

  return (
    <Typography variant={variant} component={component}>
      {linked ? (
        <Link component={RouterLink} to={`/vehicles/${vehicle.id}`} underline="none" color="inherit">
          {title}
        </Link>
      ) : (
        title
      )}
    </Typography>
  )
}
