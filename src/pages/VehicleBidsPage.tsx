import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link, useParams } from 'react-router'
import { bidCountLabel } from '../components/AuctionPanel.tsx'
import { BidSummary } from './bid/BidSummary.tsx'
import type { Vehicle } from '../types/vehicle.ts'
import { bidCount, highestBid, latestActivity } from '../util/bids.ts'
import { formatMoney, getVehicle } from '../util/data/vehicles.ts'
import { useAuction } from '../util/useAuction.ts'

export function VehicleBidsPage() {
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

  return <VehicleBids vehicle={vehicle} />
}

function VehicleBids({ vehicle }: { vehicle: Vehicle }) {
  const { live, bids } = useAuction(vehicle)
  const highest = highestBid(vehicle, bids)
  const count = bidCount(vehicle, bids)
  const activity = latestActivity(vehicle, bids)

  return (
    <Box component="section" sx={{ display: 'grid', gap: 2 }}>
      <p>
        <Link to={`/vehicles/${vehicle.id}`}>Back to vehicle</Link>
      </p>
      <Box>
        <Typography variant="h1" component="h1">
          Current bids
        </Typography>
        <Typography color="text.secondary">
          See the highest bid and the latest available activity for lot {vehicle.lot}.
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          alignItems: 'start',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 300px' },
        }}
      >
        <Card>
          <CardContent sx={{ display: 'grid', gap: 2 }}>
            <Box
              sx={{
                bgcolor: 'primary.dark',
                color: 'primary.contrastText',
                borderRadius: 1,
                p: 2,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                <Typography>Highest bid</Typography>
                <Typography>{bidCountLabel(count)}</Typography>
              </Box>
              <Typography variant="h3" component="p" sx={{ m: 0 }}>
                {highest != null ? formatMoney(highest) : 'No bids yet'}
              </Typography>
            </Box>
            <Typography variant="h3" component="h2">
              Latest activity
            </Typography>
            {activity ? (
              <Box
                component="table"
                sx={{ width: '100%', borderCollapse: 'collapse', '& th, & td': { py: 1 } }}
              >
                <Box component="thead">
                  <Box component="tr">
                    <Box component="th" sx={{ textAlign: 'left', fontWeight: 600 }}>
                      Bidder
                    </Box>
                    <Box component="th" sx={{ textAlign: 'right', fontWeight: 600 }}>
                      Amount
                    </Box>
                  </Box>
                </Box>
                <Box component="tbody">
                  <Box component="tr">
                    <Box component="td">
                      <Typography>{activity.bidder}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {activity.status}
                      </Typography>
                    </Box>
                    <Box component="td" sx={{ textAlign: 'right' }}>
                      <Typography>{formatMoney(activity.amount)}</Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            ) : (
              <Typography color="text.secondary">No bids yet</Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              This preview shows the latest available bid. Earlier bid records weren't provided.
            </Typography>
            {live ? (
              <Button component={Link} to={`/vehicles/${vehicle.id}/bid`} variant="contained">
                Place a bid
              </Button>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Accelerated demo countdown. Bidding opens automatically in this preview.
              </Typography>
            )}
          </CardContent>
        </Card>
        <BidSummary vehicle={vehicle} live={live} />
      </Box>
    </Box>
  )
}
