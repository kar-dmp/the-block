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
    width: { xs: '100%', sm: 260 },
    flexShrink: 0,
    alignSelf: 'stretch',
    position: 'relative',
    overflow: 'hidden',
  },
  detail: { width: '100%', aspectRatio: '16 / 10', borderRadius: 2 },
  thumb: { width: '100%', aspectRatio: '4 / 3', display: 'block' },
} as const

const listImage = {
  display: 'block',
  width: '100%',
  objectFit: 'cover',
  aspectRatio: { xs: '4 / 3', sm: 'auto' },
  height: { xs: 'auto', sm: '100%' },
  position: { xs: 'static', sm: 'absolute' },
  inset: { sm: 0 },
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
          aspectRatio: layout === 'list' ? { xs: '4 / 3', sm: 'auto' } : undefined,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No photo
        </Typography>
      </Box>
    )
  }

  if (layout === 'list') {
    return (
      <Box sx={{ ...frame, overflow: 'hidden' }}>
        <Box
          component="img"
          className="vehicle-photo"
          src={src}
          alt={`${name} photo ${imageIndex + 1}`}
          loading="lazy"
          sx={listImage}
        />
      </Box>
    )
  }

  return (
    <Box sx={{ ...frame, position: 'relative', overflow: 'hidden' }}>
      <Box
        component="img"
        className={layout === 'detail' ? 'vehicle-photo photo-in' : 'vehicle-photo'}
        src={src}
        alt={`${name} photo ${imageIndex + 1}`}
        loading="lazy"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          objectFit: 'cover',
        }}
      />
    </Box>
  )
}
