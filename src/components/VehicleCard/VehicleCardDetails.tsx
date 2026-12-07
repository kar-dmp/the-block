import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Vehicle } from '../../types/vehicle.ts'
import { VehicleCardFact } from './VehicleCardFact.tsx'

type VehicleCardDetailsProps = {
  vehicle: Vehicle
}

export function VehicleCardDetails({ vehicle }: VehicleCardDetailsProps) {
  return (
    <Box
      sx={{
        gridArea: 'details',
        display: 'grid',
        gap: 1.5,
        minWidth: 0,
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
      }}
    >
      <VehicleCardFact label="Exterior" value={vehicle.exterior_color} />
      <VehicleCardFact label="Interior" value={vehicle.interior_color} />
      <VehicleCardFact label="Engine" value={vehicle.engine} />
      <VehicleCardFact label="Transmission" value={vehicle.transmission} />
      <VehicleCardFact label="Drivetrain" value={vehicle.drivetrain} />
      <VehicleCardFact label="Fuel" value={vehicle.fuel_type} />
      <VehicleCardFact
        label="Odometer"
        value={`${vehicle.odometer_km.toLocaleString('en-CA')} km`}
      />
      <VehicleCardFact label="Condition" value={String(vehicle.condition_grade)} />
      <VehicleCardFact label="Title" value={vehicle.title_status} />
      <Box sx={{ gridColumn: '1 / -1' }}>
        <Typography variant="body2" color="text.secondary">
          Condition report
        </Typography>
        <Typography variant="body2">{vehicle.condition_report}</Typography>
      </Box>
      <Box sx={{ gridColumn: '1 / -1' }}>
        <Typography variant="body2" color="text.secondary">
          Damage
        </Typography>
        {vehicle.damage_notes.length === 0 ? (
          <Typography variant="body2">None reported</Typography>
        ) : (
          <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
            {vehicle.damage_notes.map((note, index) => (
              <Typography component="li" key={`${note}-${index}`} variant="body2">
                {note}
              </Typography>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  )
}
