import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import SpeedIcon from '@mui/icons-material/Speed'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import type { Vehicle } from '../../types/vehicle.ts'
import { formatLocation, formatOdometer } from '../../util/vehicleDisplay.ts'
import { VehicleCardAuction } from './VehicleCardAuction.tsx'
import { VehicleCardMedia } from './VehicleCardMedia.tsx'
import { VehicleCardSummary } from './VehicleCardSummary.tsx'

export type VehicleCardLayout = 'grid' | 'list'

type VehicleCardProps = {
  vehicle: Vehicle
  layout: VehicleCardLayout
  showYourBid?: boolean
  index?: number
}

function VehicleCardListDetails({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Box sx={{ display: 'grid', gap: 0.25, mt: 1 }}>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
      >
        <PlaceOutlinedIcon aria-hidden sx={{ fontSize: 16 }} />
        {formatLocation(vehicle)}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {vehicle.engine} · {vehicle.drivetrain} · {vehicle.exterior_color}
      </Typography>
    </Box>
  )
}

export function VehicleCard({ vehicle, layout, showYourBid = false, index = 0 }: VehicleCardProps) {
  return (
    <Box
      component="li"
      className="rise-in"
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
      sx={{ display: 'flex', minWidth: 0 }}
    >
      <Card
        className="vehicle-card"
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
          transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms ease, border-color 280ms ease',
          '&:hover, &:focus-visible': {
            transform: 'translateY(-4px)',
            borderColor: '#4a90d0',
            boxShadow: '0 18px 40px rgba(10, 27, 96, 0.12)',
          },
        }}
      >
        <VehicleCardMedia vehicle={vehicle} layout={layout} />
        <CardContent sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <VehicleCardAuction
            vehicle={vehicle}
            showYourBid={showYourBid}
            details={
              <>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                >
                  <SpeedIcon aria-hidden sx={{ fontSize: 16 }} />
                  {formatOdometer(vehicle)}
                </Typography>
                {layout === 'list' ? <VehicleCardListDetails vehicle={vehicle} /> : null}
              </>
            }
          >
            <VehicleCardSummary vehicle={vehicle} linked={false} includeTrim={false} fit />
            {vehicle.trim ? (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                {vehicle.trim}
              </Typography>
            ) : null}
          </VehicleCardAuction>
        </CardContent>
      </Card>
    </Box>
  )
}
