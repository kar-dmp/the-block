import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Vehicle } from '../../types/vehicle.ts'

type VehicleCardMediaProps = {
  vehicle: Vehicle
}

export function VehicleCardMedia({ vehicle }: VehicleCardMediaProps) {
  const name = `${vehicle.year} ${vehicle.make} ${vehicle.model}`

  if (vehicle.images.length === 0) {
    return (
      <Box
        sx={{
          gridArea: 'media',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          aspectRatio: '4 / 3',
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No photo
        </Typography>
      </Box>
    )
  }

  const [main, ...rest] = vehicle.images

  return (
    <Box sx={{ gridArea: 'media', minWidth: 0 }}>
      <Box
        component="img"
        src={main}
        alt={`${name} photo 1`}
        loading="lazy"
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: '4 / 3',
          objectFit: 'cover',
          borderRadius: 1,
        }}
      />
      {rest.length > 0 ? (
        <Box
          sx={{
            display: 'flex',
            gap: 0.5,
            mt: 0.5,
            overflowX: 'auto',
          }}
        >
          {rest.map((src, index) => (
            <Box
              key={`${src}-${index}`}
              component="img"
              src={src}
              alt={`${name} photo ${index + 2}`}
              loading="lazy"
              sx={{
                display: 'block',
                width: 64,
                height: 48,
                flexShrink: 0,
                objectFit: 'cover',
                borderRadius: 0.5,
              }}
            />
          ))}
        </Box>
      ) : null}
    </Box>
  )
}
