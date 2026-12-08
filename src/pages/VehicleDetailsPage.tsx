import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { AuctionPanel } from '../components/AuctionPanel.tsx'
import { VehicleCardFact, VehicleCardMedia, VehicleCardSummary } from '../components/VehicleCard/index.ts'
import type { Vehicle } from '../types/vehicle.ts'
import { bidCount } from '../util/bids.ts'
import { formatMoney, getVehicle } from '../util/data/vehicles.ts'
import { formatAuctionDate } from '../util/formatAuctionDate.ts'
import { moneyOr } from '../util/moneyOr.ts'
import { useSession } from '../util/session/store.ts'
import { formatLocation, formatOdometer } from '../util/vehicleDisplay.ts'

const factGrid = {
  display: 'grid',
  gap: 1.5,
  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
} as const

export function VehicleDetailsPage() {
  const { id } = useParams()
  const vehicle = id ? getVehicle(id) : undefined

  if (!vehicle) {
    return (
      <section>
        <h1>Vehicle not found</h1>
        <p>
          <Link to="/">Back to inventory</Link>
        </p>
      </section>
    )
  }

  return <VehicleDetail vehicle={vehicle} />
}

function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const [selection, setSelection] = useState({ id: vehicle.id, index: 0 })
  const bids = useSession((state) => state.bids)
  const count = bidCount(vehicle, bids)
  const hasImages = vehicle.images.length > 0
  const imageIndex =
    selection.id === vehicle.id && hasImages
      ? Math.min(selection.index, vehicle.images.length - 1)
      : 0

  return (
    <>
      <p>
        <Link to="/">Back to inventory</Link>
      </p>
      <Box component="article" sx={{ display: 'grid', gap: 3 }}>
        <Box>
          <VehicleCardMedia vehicle={vehicle} layout="detail" imageIndex={imageIndex} />
          {hasImages ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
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
                  }}
                >
                  <VehicleCardMedia vehicle={vehicle} layout="thumb" imageIndex={index} />
                </Box>
              ))}
            </Box>
          ) : null}
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <VehicleCardSummary
              vehicle={vehicle}
              component="h1"
              variant="h1"
              linked={false}
              includeTrim={false}
            />
            <Typography color="text.secondary">
              {vehicle.trim} · Lot {vehicle.lot} · {vehicle.selling_dealership}
            </Typography>
          </Box>
          <AuctionPanel vehicle={vehicle} />
        </Box>

        <Box sx={factGrid}>
          <VehicleCardFact label="VIN" value={vehicle.vin} />
          <VehicleCardFact label="Body style" value={vehicle.body_style} />
          <VehicleCardFact label="Exterior" value={vehicle.exterior_color} />
          <VehicleCardFact label="Interior" value={vehicle.interior_color} />
          <VehicleCardFact label="Engine" value={vehicle.engine} />
          <VehicleCardFact label="Transmission" value={vehicle.transmission} />
          <VehicleCardFact label="Drivetrain" value={vehicle.drivetrain} />
          <VehicleCardFact label="Fuel" value={vehicle.fuel_type} />
          <VehicleCardFact label="Odometer" value={formatOdometer(vehicle)} />
          <VehicleCardFact label="Condition" value={String(vehicle.condition_grade)} />
          <VehicleCardFact label="Title" value={vehicle.title_status} />
          <Box sx={{ gridColumn: '1 / -1' }}>
            <VehicleCardFact label="Condition report" value={vehicle.condition_report} />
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

        <Box sx={factGrid}>
          <VehicleCardFact label="Location" value={formatLocation(vehicle)} />
          <VehicleCardFact
            label="Auction"
            value={formatAuctionDate(vehicle.auction_start)}
          />
          <VehicleCardFact label="Starting bid" value={formatMoney(vehicle.starting_bid)} />
          <VehicleCardFact label="Reserve" value={moneyOr(vehicle.reserve_price)} />
          <VehicleCardFact label="Buy now" value={moneyOr(vehicle.buy_now_price)} />
          <VehicleCardFact label="Bids" value={String(count)} />
        </Box>
      </Box>
    </>
  )
}
