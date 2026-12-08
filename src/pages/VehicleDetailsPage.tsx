import { useState } from 'react'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { AuctionPanel } from '../components/AuctionPanel.tsx'
import { ConditionReport } from '../components/ConditionReport.tsx'
import { VehicleSpecifications } from '../components/VehicleSpecifications.tsx'
import { VehicleCardMedia, VehicleCardSummary } from '../components/VehicleCard/index.ts'
import type { Vehicle } from '../types/vehicle.ts'
import { getVehicle } from '../util/data/vehicles.ts'
import { formatLocation } from '../util/vehicleDisplay.ts'

export function VehicleDetailsPage() {
  const { id } = useParams()
  const vehicle = id ? getVehicle(id) : undefined

  if (!vehicle) {
    return (
      <section>
        <h1>Vehicle not found</h1>
        <p>
          <Link className="back-link" to="/">Back to inventory</Link>
        </p>
      </section>
    )
  }

  return <VehicleDetail vehicle={vehicle} />
}

function Dealership({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card>
      <CardContent sx={{ display: 'grid', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
          <StorefrontOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary', mt: 0.25 }} />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Selling dealership
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>{vehicle.selling_dealership}</Typography>
          </Box>
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}
        >
          <PlaceOutlinedIcon sx={{ fontSize: 16 }} />
          {formatLocation(vehicle)}
        </Typography>
      </CardContent>
    </Card>
  )
}

function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const [selection, setSelection] = useState({ id: vehicle.id, index: 0 })
  const hasImages = vehicle.images.length > 0
  const imageIndex =
    selection.id === vehicle.id && hasImages
      ? Math.min(selection.index, vehicle.images.length - 1)
      : 0

  return (
    <>
      <p>
        <Link className="back-link" to="/">Back to inventory</Link>
      </p>
      <Box component="article" sx={{ display: 'grid', gap: 2, mt: 2 }}>
        <VehicleCardSummary
          vehicle={vehicle}
          component="h1"
          variant="h1"
          linked={false}
          includeTrim={false}
        />
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            alignItems: 'start',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 320px' },
          }}
        >
          <Box>
            <Box sx={{ position: 'relative' }}>
              <VehicleCardMedia key={imageIndex} vehicle={vehicle} layout="detail" imageIndex={imageIndex} />
              {hasImages ? (
                <Typography
                  variant="body2"
                  sx={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    px: 1,
                    py: 0.25,
                    borderRadius: 999,
                    bgcolor: 'background.paper',
                    fontWeight: 600,
                  }}
                >
                  {vehicle.images.length} photos
                </Typography>
              ) : null}
            </Box>
            {hasImages ? (
              <Box
                sx={{
                  display: 'grid',
                  gap: 1,
                  mt: 1,
                  gridTemplateColumns: `repeat(${Math.min(vehicle.images.length, 4)}, minmax(0, 1fr))`,
                }}
              >
                {vehicle.images.map((src, index) => (
                  <Box
                    key={`${src}-${index}`}
                    component="button"
                    type="button"
                    aria-label={`Photo ${index + 1}`}
                    aria-pressed={index === imageIndex}
                    onClick={() => setSelection({ id: vehicle.id, index })}
                    sx={{
                      p: 0,
                      border: 2,
                      borderColor: index === imageIndex ? 'primary.main' : 'transparent',
                      borderRadius: 1,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      bgcolor: 'transparent',
                      lineHeight: 0,
                      transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <VehicleCardMedia vehicle={vehicle} layout="thumb" imageIndex={index} />
                  </Box>
                ))}
              </Box>
            ) : null}
          </Box>

          <Box sx={{ display: 'grid', gap: 2, alignContent: 'start' }}>
            <AuctionPanel vehicle={vehicle} />
            <Dealership vehicle={vehicle} />
          </Box>

          <VehicleSpecifications vehicle={vehicle} />
          <ConditionReport vehicle={vehicle} />
        </Box>
      </Box>
    </>
  )
}
