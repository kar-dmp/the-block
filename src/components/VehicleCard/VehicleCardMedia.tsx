import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Vehicle } from '../../types/vehicle.ts'
import type { VehicleCardLayout } from './VehicleCard.tsx'

export type VehicleMediaLayout = VehicleCardLayout | 'detail' | 'thumb'

type VehicleCardMediaProps = {
  vehicle: Vehicle
  layout: VehicleMediaLayout
  imageIndex?: number
}

const frames = {
  grid: { width: '100%', aspectRatio: '4 / 3' },
  list: {
    width: { xs: '100%', sm: 168 },
    aspectRatio: { xs: '4 / 3', sm: 'auto' },
    height: { sm: 112 },
    flexShrink: 0,
  },
  detail: { width: '100%', aspectRatio: '4 / 3' },
  thumb: { width: 96, aspectRatio: '4 / 3', display: 'block' },
} as const

export function VehicleCardMedia({ vehicle, layout, imageIndex = 0 }: VehicleCardMediaProps) {
  const name = `${vehicle.year} ${vehicle.make} ${vehicle.model}`
  const frame = frames[layout]
  const src = vehicle.images[imageIndex]

  if (!src) {
    return (
      <Box
        sx={{
          ...frame,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'action.hover',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No photo
        </Typography>
      </Box>
    )
  }

  return (
    <Box
      component="img"
      src={src}
      alt={`${name} photo ${imageIndex + 1}`}
      loading="lazy"
      sx={{
        ...frame,
        display: 'block',
        objectFit: 'cover',
      }}
    />
  )
}
