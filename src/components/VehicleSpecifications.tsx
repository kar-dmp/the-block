import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Vehicle } from '../types/vehicle.ts'
import { formatOdometer } from '../util/vehicleDisplay.ts'

function displayValue(value: string) {
  if (!value) return value
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function VehicleSpecifications({ vehicle }: { vehicle: Vehicle }) {
  const facts: [string, string][] = [
    ['Body style', displayValue(vehicle.body_style)],
    ['Exterior color', displayValue(vehicle.exterior_color)],
    ['Interior color', displayValue(vehicle.interior_color)],
    ['Engine', vehicle.engine],
    ['Transmission', displayValue(vehicle.transmission)],
    ['Drivetrain', vehicle.drivetrain],
    ['Fuel type', displayValue(vehicle.fuel_type)],
    ['Odometer', formatOdometer(vehicle)],
    ['Title status', displayValue(vehicle.title_status)],
    ['VIN', vehicle.vin],
    ['Listing ID', vehicle.id],
  ]

  return (
    <Box
      component="section"
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        p: { xs: 2, sm: 2.5 },
      }}
    >
      <Typography variant="h2" component="h2" sx={{ mb: 1 }}>
        Vehicle specifications
      </Typography>
      <Box
        sx={{
          display: 'grid',
          columnGap: 3,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
        }}
      >
        {facts.map(([label, value]) => (
          <Box key={label} sx={{ py: 1.25, borderTop: 1, borderColor: 'divider', minWidth: 0 }}>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Typography sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{value}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
